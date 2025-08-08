// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {Address} from "@openzeppelin/contracts/utils/Address.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import "./TaskRoveCore.sol";
import "./ITaskRove.sol";

/**
 * @title TaskRoveManagement
 * @dev Management functions for TaskRove platform
 */
contract TaskRoveManagement is TaskRoveCore, AccessControl, ITaskRoveManagement {
    using Address for address payable;

    /**
     * @dev Verify a business (only verifiers can do this)
     */
    function verifyBusiness(
        address _business,
        bool _isWomenOwned
    ) external override onlyRole(VERIFIER_ROLE) {
        if (businesses[_business].owner == address(0)) {
            revert BusinessNotRegistered(_business);
        }

        businesses[_business].status = BusinessStatus.Verified;
        businesses[_business].isWomenOwned = _isWomenOwned;

        emit BusinessVerified(_business, msg.sender, block.number);
    }

    /**
     * @dev Award contract to a team
     */
    function awardContract(
        uint256 _contractId,
        uint256 _teamId
    ) external override validContract(_contractId) validTeam(_teamId) onlyContractIssuer(_contractId) {
        if (contracts[_contractId].status != ContractStatus.Open) {
            revert ContractNotActive(_contractId);
        }
        if (teams[_teamId].contractId != _contractId) {
            revert InvalidTeamComposition();
        }

        contracts[_contractId].status = ContractStatus.InProgress;

        // Update business contracts tracking
        address[] memory members = teams[_teamId].members;
        _addContractToBusiness(_contractId, members);

        totalActiveContracts--;

        emit ContractAwarded(_contractId, _teamId, msg.sender);
    }

    /**
     * @dev Create milestones for a contract
     */
    function createMilestones(
        uint256 _contractId,
        string[] calldata _descriptions,
        uint256[] calldata _values,
        uint256[] calldata _deadlines
    ) external override validContract(_contractId) onlyContractIssuer(_contractId) {
        if (_descriptions.length != _values.length || _values.length != _deadlines.length) {
            revert InvalidMilestoneConfiguration();
        }

        uint256 totalMilestoneValue = 0;
        for (uint256 i = 0; i < _values.length; i++) {
            totalMilestoneValue += _values[i];
        }

        if (totalMilestoneValue > contracts[_contractId].totalValue) {
            revert InvalidMilestoneConfiguration();
        }

        // Find the awarded team for this contract
        uint256[] memory teamIds = contractTeams[_contractId];
        uint256 awardedTeamId = 0;
        for (uint256 i = 0; i < teamIds.length; i++) {
            if (teams[teamIds[i]].isActive) {
                awardedTeamId = teamIds[i];
                break;
            }
        }

        for (uint256 i = 0; i < _descriptions.length; i++) {
            uint256 milestoneId = nextMilestoneId++;

            milestones[milestoneId] = Milestone({
                milestoneId: milestoneId,
                contractId: _contractId,
                teamId: awardedTeamId,
                description: _descriptions[i],
                value: _values[i],
                deadline: _deadlines[i],
                status: MilestoneStatus.Pending,
                completedBlock: 0,
                deliverableHash: bytes32(0)
            });

            _addMilestoneToContract(milestoneId, _contractId);
            escrowAccounts[_contractId].milestoneAllocations[milestoneId] = _values[i];

            emit MilestoneCreated(milestoneId, _contractId, _descriptions[i], _values[i]);
        }
    }

    /**
     * @dev Start milestone work
     */
    function startMilestone(uint256 _milestoneId) 
        external 
        validMilestone(_milestoneId) 
        onlyTeamMember(milestones[_milestoneId].teamId) 
    {
        Milestone storage milestone = milestones[_milestoneId];
        
        if (milestone.status != MilestoneStatus.Pending) {
            revert MilestoneNotReady(_milestoneId);
        }
        
        milestone.status = MilestoneStatus.InProgress;
    }

    /**
     * @dev Release milestone payment
     */
    function releaseMilestonePayment(
        uint256 _milestoneId
    ) external override validMilestone(_milestoneId) onlyContractIssuer(milestones[_milestoneId].contractId) nonReentrant {
        Milestone storage milestone = milestones[_milestoneId];

        if (milestone.status != MilestoneStatus.Completed) {
            revert MilestoneNotReady(_milestoneId);
        }

        uint256 contractId = milestone.contractId;
        uint256 teamId = milestone.teamId;
        uint256 milestoneValue = milestone.value;

        // Calculate platform fee
        uint256 platformFee = (milestoneValue * platformFeeRate) / PRECISION;
        uint256 netPayment = milestoneValue - platformFee;

        // Update escrow accounting
        escrowAccounts[contractId].releasedAmount += milestoneValue;
        escrowAccounts[contractId].lockedAmount -= milestoneValue;

        // Distribute payment to team members
        Team storage team = teams[teamId];
        for (uint256 i = 0; i < team.members.length; i++) {
            address member = team.members[i];
            uint256 memberShare = team.memberShares[i];
            uint256 memberPayment = (netPayment * memberShare) / PRECISION;

            businesses[member].totalEarnings += memberPayment;
            payable(member).sendValue(memberPayment);

            emit PaymentReleased(contractId, _milestoneId, member, memberPayment);
        }

        // Collect platform fee
        totalFeesCollected += platformFee;
        totalValueProcessed += milestoneValue;

        // Update reputation scores
        for (uint256 i = 0; i < team.members.length; i++) {
            businesses[team.members[i]].reputationScore += 10; // Base reputation increase
        }
    }

    /**
     * @dev Resolve a dispute (moderators only)
     */
    function resolveDispute(
        uint256 _disputeId,
        bool _favorComplainant
    ) external override onlyRole(MODERATOR_ROLE) {
        if (_disputeId >= nextDisputeId) revert DisputeNotFound(_disputeId);

        Dispute storage dispute = disputes[_disputeId];

        if (dispute.status != DisputeStatus.Open) {
            revert DisputeResolutionExpired(_disputeId);
        }

        dispute.status = DisputeStatus.Resolved;
        dispute.resolvedBlock = block.number;
        dispute.resolver = msg.sender;

        // Apply resolution logic based on dispute outcome
        if (_favorComplainant) {
            // Adjust reputation scores
            if (businesses[dispute.respondent].reputationScore >= 5) {
                businesses[dispute.respondent].reputationScore -= 5;
            }
        } else {
            if (businesses[dispute.complainant].reputationScore >= 2) {
                businesses[dispute.complainant].reputationScore -= 2;
            }
            businesses[dispute.respondent].reputationScore += 2;
        }

        emit DisputeResolved(_disputeId, msg.sender, block.number);
    }

    /**
     * @dev Complete a contract
     */
    function completeContract(
        uint256 _contractId
    ) external validContract(_contractId) onlyContractIssuer(_contractId) {
        contracts[_contractId].status = ContractStatus.Completed;

        // Update statistics for all team members
        uint256[] memory teamIds = contractTeams[_contractId];
        for (uint256 i = 0; i < teamIds.length; i++) {
            Team storage team = teams[teamIds[i]];
            if (team.isActive) {
                for (uint256 j = 0; j < team.members.length; j++) {
                    businesses[team.members[j]].completedContracts++;
                    businesses[team.members[j]].reputationScore += 5;
                }
                break; // Only count the winning team
            }
        }

        totalCompletedContracts++;
        escrowAccounts[_contractId].isActive = false;
    }

    /**
     * @dev Update platform fee rate
     */
    function updatePlatformFeeRate(uint256 _newRate) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(_newRate <= 500, "Fee rate too high"); // Max 5%
        platformFeeRate = _newRate;
        
        emit EmergencyAction(msg.sender, "Platform fee updated", address(0), block.number);
    }

    /**
     * @dev Update contract value limits
     */
    function updateContractLimits(
        uint256 _minValue,
        uint256 _maxValue
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(_minValue > 0 && _maxValue > _minValue, "Invalid limits");
        minContractValue = _minValue;
        maxContractValue = _maxValue;
        
        emit EmergencyAction(msg.sender, "Contract limits updated", address(0), block.number);
    }

    /**
     * @dev Suspend a business
     */
    function suspendBusiness(
        address _business,
        string calldata _reason
    ) external onlyRole(MODERATOR_ROLE) {
        if (businesses[_business].owner == address(0)) {
            revert BusinessNotRegistered(_business);
        }

        businesses[_business].status = BusinessStatus.Suspended;

        emit EmergencyAction(msg.sender, _reason, _business, block.number);
    }

    /**
     * @dev Reactivate a suspended business
     */
    function reactivateBusiness(address _business) external onlyRole(MODERATOR_ROLE) {
        if (businesses[_business].owner == address(0)) {
            revert BusinessNotRegistered(_business);
        }

        businesses[_business].status = BusinessStatus.Verified;

        emit EmergencyAction(msg.sender, "Business reactivated", _business, block.number);
    }

    /**
     * @dev Emergency contract cancellation
     */
    function emergencyCancelContract(
        uint256 _contractId,
        string calldata _reason
    ) external onlyRole(EMERGENCY_ROLE) validContract(_contractId) nonReentrant {
        contracts[_contractId].status = ContractStatus.Cancelled;

        // Refund escrowed funds to contract issuer
        EscrowAccount storage escrow = escrowAccounts[_contractId];
        uint256 refundAmount = escrow.totalAmount - escrow.releasedAmount;

        if (refundAmount > 0) {
            escrow.lockedAmount = 0;
            escrow.isActive = false;
            payable(contracts[_contractId].issuer).sendValue(refundAmount);
        }

        emit EmergencyAction(msg.sender, _reason, address(uint160(_contractId)), block.number);
    }

    /**
     * @dev Withdraw platform fees
     */
    function withdrawFees(uint256 _amount, address payable _recipient) external onlyRole(DEFAULT_ADMIN_ROLE) nonReentrant {
        require(_amount <= totalFeesCollected, "Insufficient fees");
        require(_amount <= address(this).balance, "Insufficient contract balance");
        require(_recipient != address(0), "Invalid recipient");

        totalFeesCollected -= _amount;
        _recipient.sendValue(_amount);

        emit EmergencyAction(msg.sender, "Fee withdrawal", _recipient, block.number);
    }

    /**
     * @dev Pause contract operations
     */
    function pause() external onlyRole(EMERGENCY_ROLE) {
        _pause();
        emit EmergencyAction(msg.sender, "Contract paused", address(0), block.number);
    }

    /**
     * @dev Unpause contract operations
     */
    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _unpause();
        emit EmergencyAction(msg.sender, "Contract unpaused", address(0), block.number);
    }

    /**
     * @dev Escalate dispute to higher authority
     */
    function escalateDispute(uint256 _disputeId) external onlyRole(MODERATOR_ROLE) {
        if (_disputeId >= nextDisputeId) revert DisputeNotFound(_disputeId);

        Dispute storage dispute = disputes[_disputeId];
        
        if (dispute.status != DisputeStatus.Open) {
            revert DisputeResolutionExpired(_disputeId);
        }

        dispute.status = DisputeStatus.Escalated;
        
        emit EmergencyAction(msg.sender, "Dispute escalated", address(uint160(_disputeId)), block.number);
    }

    /**
     * @dev Update security parameters
     */
    function updateSecurityParameters(
        uint256 _disputeResolutionTimeLimit,
        uint256 _milestoneCompletionBuffer
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(_disputeResolutionTimeLimit > 0, "Invalid dispute time limit");
        require(_milestoneCompletionBuffer > 0, "Invalid milestone buffer");
        
        disputeResolutionTimeLimit = _disputeResolutionTimeLimit;
        milestoneCompletionBuffer = _milestoneCompletionBuffer;
        
        emit EmergencyAction(msg.sender, "Security parameters updated", address(0), block.number);
    }
}
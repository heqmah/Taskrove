// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "./TaskRoveManagement.sol";
import "./ITaskRove.sol";

/**
 * @title TaskRoveView
 * @dev View functions for TaskRove platform
 */
contract TaskRoveView is TaskRoveManagement, ITaskRoveView {

    /**
     * @dev Get business details
     */
    function getBusiness(address _business) 
        external 
        view 
        override
        returns (
            string memory name,
            string memory description,
            string[] memory skills,
            uint256 capacity,
            BusinessStatus status,
            uint256 reputationScore,
            uint256 completedContracts,
            uint256 totalEarnings,
            bool isWomenOwned
        ) 
    {
        Business storage business = businesses[_business];
        return (
            business.name,
            business.description,
            business.skills,
            business.capacity,
            business.status,
            business.reputationScore,
            business.completedContracts,
            business.totalEarnings,
            business.isWomenOwned
        );
    }

    /**
     * @dev Get contract details
     */
    function getContract(uint256 _contractId) 
        external 
        view 
        override
        validContract(_contractId)
        returns (
            address issuer,
            string memory title,
            string memory description,
            string[] memory requiredSkills,
            uint256 totalValue,
            uint256 maxTeamSize,
            uint256 deadline,
            ContractStatus status
        ) 
    {
        ContractOpportunity storage contractOpp = contracts[_contractId];
        return (
            contractOpp.issuer,
            contractOpp.title,
            contractOpp.description,
            contractOpp.requiredSkills,
            contractOpp.totalValue,
            contractOpp.maxTeamSize,
            contractOpp.deadline,
            contractOpp.status
        );
    }

    /**
     * @dev Get team details
     */
    function getTeam(uint256 _teamId) 
        external 
        view 
        validTeam(_teamId)
        returns (
            uint256 contractId,
            address[] memory members,
            uint256[] memory memberShares,
            address leadBusiness,
            uint256 totalCapacity,
            bool isActive
        ) 
    {
        Team storage team = teams[_teamId];
        return (
            team.contractId,
            team.members,
            team.memberShares,
            team.leadBusiness,
            team.totalCapacity,
            team.isActive
        );
    }

    /**
     * @dev Get milestone details
     */
    function getMilestone(uint256 _milestoneId) 
        external 
        view 
        validMilestone(_milestoneId)
        returns (
            uint256 contractId,
            uint256 teamId,
            string memory description,
            uint256 value,
            uint256 deadline,
            MilestoneStatus status
        ) 
    {
        Milestone storage milestone = milestones[_milestoneId];
        return (
            milestone.contractId,
            milestone.teamId,
            milestone.description,
            milestone.value,
            milestone.deadline,
            milestone.status
        );
    }

    /**
     * @dev Get dispute details
     */
    function getDispute(uint256 _disputeId) 
        external 
        view 
        returns (
            uint256 contractId,
            uint256 milestoneId,
            address complainant,
            address respondent,
            string memory reason,
            DisputeStatus status,
            uint256 createdBlock,
            address resolver
        ) 
    {
        if (_disputeId >= nextDisputeId) revert DisputeNotFound(_disputeId);

        Dispute storage dispute = disputes[_disputeId];
        return (
            dispute.contractId,
            dispute.milestoneId,
            dispute.complainant,
            dispute.respondent,
            dispute.reason,
            dispute.status,
            dispute.createdBlock,
            dispute.resolver
        );
    }

    /**
     * @dev Get contracts by skill
     */
    function getContractsBySkill(string calldata _skill) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return skillBasedContracts[_skill];
    }

    /**
     * @dev Get business contracts
     */
    function getBusinessContracts(address _business) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return businessContracts[_business];
    }

    /**
     * @dev Get contract teams
     */
    function getContractTeams(uint256 _contractId) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return contractTeams[_contractId];
    }

    /**
     * @dev Get contract milestones
     */
    function getContractMilestones(uint256 _contractId) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return contractMilestones[_contractId];
    }

    /**
     * @dev Get platform statistics
     */
    function getPlatformStats() 
        external 
        view 
        override
        returns (
            uint256 totalBusinesses,
            uint256 activeContracts,
            uint256 completedContracts,
            uint256 totalValue,
            uint256 feesCollected
        ) 
    {
        return (
            totalRegisteredBusinesses,
            totalActiveContracts,
            totalCompletedContracts,
            totalValueProcessed,
            totalFeesCollected
        );
    }

    /**
     * @dev Get escrow account details
     */
    function getEscrowAccount(uint256 _contractId) 
        external 
        view 
        returns (
            uint256 totalAmount,
            uint256 releasedAmount,
            uint256 lockedAmount,
            bool isActive
        ) 
    {
        EscrowAccount storage escrow = escrowAccounts[_contractId];
        return (
            escrow.totalAmount,
            escrow.releasedAmount,
            escrow.lockedAmount,
            escrow.isActive
        );
    }

    /**
     * @dev Get business performance metrics
     */
    function getBusinessMetrics(address _business) 
        external 
        view 
        returns (
            uint256 totalContracts,
            uint256 completedContracts,
            uint256 totalEarnings,
            uint256 averageContractValue,
            uint256 reputationScore,
            uint256 successRate
        ) 
    {
        if (businesses[_business].owner == address(0)) {
            revert BusinessNotRegistered(_business);
        }

        Business storage business = businesses[_business];
        uint256[] memory contractIds = businessContracts[_business];

        totalContracts = contractIds.length;
        completedContracts = business.completedContracts;
        totalEarnings = business.totalEarnings;
        reputationScore = business.reputationScore;

        if (totalContracts > 0) {
            averageContractValue = totalEarnings / totalContracts;
            successRate = (completedContracts * 100) / totalContracts;
        }

        return (
            totalContracts,
            completedContracts,
            totalEarnings,
            averageContractValue,
            reputationScore,
            successRate
        );
    }

    /**
     * @dev Get contract progress
     */
    function getContractProgress(uint256 _contractId) 
        external 
        view 
        validContract(_contractId)
        returns (
            uint256 totalMilestones,
            uint256 completedMilestones,
            uint256 totalValue,
            uint256 releasedValue,
            uint256 progressPercentage
        ) 
    {
        uint256[] memory milestoneIds = contractMilestones[_contractId];
        totalMilestones = milestoneIds.length;

        for (uint256 i = 0; i < milestoneIds.length; i++) {
            Milestone storage milestone = milestones[milestoneIds[i]];
            totalValue += milestone.value;

            if (milestone.status == MilestoneStatus.Completed) {
                completedMilestones++;
                releasedValue += milestone.value;
            }
        }

        if (totalMilestones > 0) {
            progressPercentage = (completedMilestones * 100) / totalMilestones;
        }

        return (totalMilestones, completedMilestones, totalValue, releasedValue, progressPercentage);
    }

    /**
     * @dev Get open contracts with pagination
     */
    function getOpenContracts(
        uint256 _offset,
        uint256 _limit
    ) external view returns (
        uint256[] memory contractIds,
        uint256 totalOpen
    ) {
        uint256[] memory tempIds = new uint256[](_limit);
        uint256 count = 0;
        uint256 openCount = 0;

        for (uint256 i = 0; i < nextContractId && count < _limit; i++) {
            if (contracts[i].status == ContractStatus.Open) {
                if (openCount >= _offset) {
                    tempIds[count] = i;
                    count++;
                }
                openCount++;
            }
        }

        contractIds = new uint256[](count);
        for (uint256 i = 0; i < count; i++) {
            contractIds[i] = tempIds[i];
        }

        totalOpen = openCount;
        return (contractIds, totalOpen);
    }

    /**
     * @dev Get business teams
     */
    function getBusinessTeams(address _business) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return businessTeams[_business];
    }

    /**
     * @dev Get milestone allocation for contract
     */
    function getMilestoneAllocation(uint256 _contractId, uint256 _milestoneId) 
        external 
        view 
        returns (uint256) 
    {
        return escrowAccounts[_contractId].milestoneAllocations[_milestoneId];
    }

    /**
     * @dev Get contract version and platform info
     */
    function getPlatformInfo() 
        external 
        pure 
        returns (
            string memory name,
            string memory version,
            string memory description
        ) 
    {
        return (
            "TaskRove",
            "1.0.0",
            "Empowering Women-Led Business Collaboration on Hedera"
        );
    }

    /**
     * @dev Check if address has specific role
     */
    function hasRole(bytes32 role, address account) public view override returns (bool) {
        return super.hasRole(role, account);
    }

    /**
     * @dev Get role admin
     */
    function getRoleAdmin(bytes32 role) public view override returns (bytes32) {
        return super.getRoleAdmin(role);
    }
}
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {Address} from "@openzeppelin/contracts/utils/Address.sol";
import "./TaskRoveStorage.sol";
import "./TaskRoveEvents.sol";
import "./ITaskRove.sol";

/**
 * @title TaskRoveCore
 * @dev Core business logic for TaskRove platform
 */
contract TaskRoveCore is TaskRoveStorage, TaskRoveEvents, ReentrancyGuard, Pausable, ITaskRoveCore {
    using Address for address payable;

    // Constructor (empty since this inherits from other contracts)
    constructor() {
        // Events are inherited from TaskRoveEvents
    }

    /**
     * @dev Register a new women-owned business
     */
    function registerBusiness(
        string calldata _name,
        string calldata _description,
        string[] calldata _skills,
        uint256 _capacity,
        bytes32 _verificationHash
    ) external override whenNotPaused {
        require(businesses[msg.sender].owner == address(0), "Already registered");
        require(bytes(_name).length > 0, "Invalid name");
        require(_skills.length > 0, "Need skills");
        require(_capacity > 0, "Invalid capacity");

        // Create business struct in memory first
        Business memory newBusiness = Business({
            owner: msg.sender,
            name: _name,
            description: _description,
            skills: new string[](0), // Initialize empty, will copy separately
            capacity: _capacity,
            status: BusinessStatus.Pending,
            reputationScore: 0,
            completedContracts: 0,
            totalEarnings: 0,
            registrationBlock: block.number,
            verificationHash: _verificationHash,
            isWomenOwned: true
        });

        // Assign to storage
        businesses[msg.sender] = newBusiness;
        
        // Manually copy skills array
        delete businesses[msg.sender].skills;
        for (uint256 i = 0; i < _skills.length; i++) {
            businesses[msg.sender].skills.push(_skills[i]);
        }

        totalRegisteredBusinesses++;

        emit BusinessRegistered(msg.sender, _name, block.number);
    }

    /**
     * @dev Post a new contract opportunity
     */
    function postContract(
        string calldata _title,
        string calldata _description,
        string[] calldata _requiredSkills,
        uint256 _maxTeamSize,
        uint256 _deadline,
        bytes32 _requirementsHash
    ) external payable override nonReentrant whenNotPaused {
        if (msg.value < minContractValue || msg.value > maxContractValue) {
            revert InvalidContractValue(msg.value);
        }
        require(bytes(_title).length > 0, "Invalid title");
        require(_requiredSkills.length > 0, "Need skills");
        require(_maxTeamSize > 0, "Invalid size");
        require(_deadline > block.timestamp, "Invalid deadline");

        uint256 contractId = nextContractId++;

        // Create contract struct in memory first
        ContractOpportunity memory newContract = ContractOpportunity({
            contractId: contractId,
            issuer: msg.sender,
            title: _title,
            description: _description,
            requiredSkills: new string[](0), // Initialize empty, will copy separately
            totalValue: msg.value,
            maxTeamSize: _maxTeamSize,
            deadline: _deadline,
            status: ContractStatus.Open,
            createdBlock: block.number,
            requirementsHash: _requirementsHash
        });

        // Assign to storage
        contracts[contractId] = newContract;
        
        // Manually copy required skills array
        delete contracts[contractId].requiredSkills;
        for (uint256 i = 0; i < _requiredSkills.length; i++) {
            contracts[contractId].requiredSkills.push(_requiredSkills[i]);
        }

        // Initialize escrow account
        escrowAccounts[contractId].contractId = contractId;
        escrowAccounts[contractId].totalAmount = msg.value;
        escrowAccounts[contractId].lockedAmount = msg.value;
        escrowAccounts[contractId].isActive = true;

        // Index by skills for efficient matching
        _addContractToSkillIndex(contractId, _requiredSkills);

        totalActiveContracts++;

        emit ContractPosted(contractId, msg.sender, _title, msg.value);
        emit FundsEscrowed(contractId, msg.sender, msg.value);
    }

    /**
     * @dev Form a team for a contract
     */
    function formTeam(
        uint256 _contractId,
        address[] calldata _members,
        uint256[] calldata _memberShares,
        bytes32 _agreementHash
    ) external override validContract(_contractId) onlyVerifiedBusiness whenNotPaused {
        if (contracts[_contractId].status != ContractStatus.Open) {
            revert ContractNotActive(_contractId);
        }
        if (_members.length == 0 || _members.length > contracts[_contractId].maxTeamSize) {
            revert InvalidTeamComposition();
        }
        if (_members.length != _memberShares.length) {
            revert InvalidTeamComposition();
        }

        // Validate share distribution
        uint256 totalShares = 0;
        for (uint256 i = 0; i < _memberShares.length; i++) {
            totalShares += _memberShares[i];
        }
        if (totalShares != PRECISION) { // Must equal 100.00%
            revert InvalidShareDistribution();
        }

        // Validate all members are verified businesses
        uint256 totalCapacity = 0;
        for (uint256 i = 0; i < _members.length; i++) {
            if (businesses[_members[i]].status != BusinessStatus.Verified) {
                revert BusinessNotVerified(_members[i]);
            }
            totalCapacity += businesses[_members[i]].capacity;
        }

        uint256 teamId = nextTeamId++;

        teams[teamId] = Team({
            teamId: teamId,
            contractId: _contractId,
            members: _members,
            memberShares: _memberShares,
            leadBusiness: msg.sender,
            totalCapacity: totalCapacity,
            proposalSubmissionBlock: block.number,
            agreementHash: _agreementHash,
            isActive: true
        });

        // Index team for efficient queries
        _addTeamToIndices(teamId, _contractId, _members);

        emit TeamFormed(teamId, _contractId, msg.sender, _members);
        emit ProposalSubmitted(teamId, _contractId, block.number);
    }

    /**
     * @dev Complete a milestone
     */
    function completeMilestone(
        uint256 _milestoneId,
        bytes32 _deliverableHash
    ) external validMilestone(_milestoneId) onlyTeamMember(milestones[_milestoneId].teamId) whenNotPaused {
        Milestone storage milestone = milestones[_milestoneId];

        if (milestone.status != MilestoneStatus.InProgress) {
            revert MilestoneNotReady(_milestoneId);
        }

        milestone.status = MilestoneStatus.Completed;
        milestone.completedBlock = block.number;
        milestone.deliverableHash = _deliverableHash;

        emit MilestoneCompleted(_milestoneId, milestone.contractId, block.number);
    }

    /**
     * @dev Raise a dispute
     */
    function raiseDispute(
        uint256 _contractId,
        uint256 _milestoneId,
        address _respondent,
        string calldata _reason,
        bytes32 _evidenceHash
    ) external validContract(_contractId) validMilestone(_milestoneId) whenNotPaused {
        uint256 disputeId = nextDisputeId++;

        disputes[disputeId] = Dispute({
            disputeId: disputeId,
            contractId: _contractId,
            milestoneId: _milestoneId,
            complainant: msg.sender,
            respondent: _respondent,
            reason: _reason,
            status: DisputeStatus.Open,
            createdBlock: block.number,
            resolvedBlock: 0,
            resolver: address(0),
            evidenceHash: _evidenceHash
        });

        emit DisputeRaised(disputeId, _contractId, msg.sender, _reason);
    }

    /**
     * @dev Update business profile
     */
    function updateBusinessProfile(
        string calldata _name,
        string calldata _description,
        string[] calldata _skills,
        uint256 _capacity
    ) external onlyRegisteredBusiness whenNotPaused {
        Business storage business = businesses[msg.sender];

        if (bytes(_name).length > 0) {
            business.name = _name;
        }
        if (bytes(_description).length > 0) {
            business.description = _description;
        }
        if (_skills.length > 0) {
            // Clear existing skills and copy new ones
            delete business.skills;
            for (uint256 i = 0; i < _skills.length; i++) {
                business.skills.push(_skills[i]);
            }
        }
        if (_capacity > 0) {
            business.capacity = _capacity;
        }

        emit BusinessProfileUpdated(msg.sender, block.number);
    }

    /**
     * @dev Calculate match score between business skills and contract requirements
     */
    function calculateMatchScore(
        string[] memory _businessSkills,
        string[] memory _requiredSkills
    ) public pure returns (uint256) {
        if (_requiredSkills.length == 0) return 0;

        uint256 matches = 0;
        for (uint256 i = 0; i < _requiredSkills.length; i++) {
            for (uint256 j = 0; j < _businessSkills.length; j++) {
                if (keccak256(bytes(_requiredSkills[i])) == keccak256(bytes(_businessSkills[j]))) {
                    matches++;
                    break;
                }
            }
        }

        return (matches * 100) / _requiredSkills.length; // Return percentage match
    }

    /**
     * @dev Get available contracts for a business based on skills
     */
    function getMatchingContracts(
        address _business,
        uint256 _offset,
        uint256 _limit
    ) external view returns (
        uint256[] memory contractIds,
        uint256[] memory matchScores
    ) {
        if (businesses[_business].owner == address(0)) {
            revert BusinessNotRegistered(_business);
        }

        string[] memory businessSkills = businesses[_business].skills;
        uint256[] memory candidates = new uint256[](nextContractId);
        uint256[] memory scores = new uint256[](nextContractId);
        uint256 candidateCount = 0;

        // Find matching contracts
        for (uint256 i = 0; i < nextContractId; i++) {
            if (contracts[i].status == ContractStatus.Open) {
                uint256 matchScore = calculateMatchScore(businessSkills, contracts[i].requiredSkills);
                if (matchScore > 0) {
                    candidates[candidateCount] = i;
                    scores[candidateCount] = matchScore;
                    candidateCount++;
                }
            }
        }

        // Sort by match score (simple bubble sort for demonstration)
        for (uint256 i = 0; i < candidateCount; i++) {
            for (uint256 j = i + 1; j < candidateCount; j++) {
                if (scores[i] < scores[j]) {
                    uint256 tempId = candidates[i];
                    uint256 tempScore = scores[i];
                    candidates[i] = candidates[j];
                    scores[i] = scores[j];
                    candidates[j] = tempId;
                    scores[j] = tempScore;
                }
            }
        }

        // Apply pagination
        uint256 start = _offset > candidateCount ? candidateCount : _offset;
        uint256 end = start + _limit > candidateCount ? candidateCount : start + _limit;
        uint256 resultCount = end - start;

        contractIds = new uint256[](resultCount);
        matchScores = new uint256[](resultCount);

        for (uint256 i = 0; i < resultCount; i++) {
            contractIds[i] = candidates[start + i];
            matchScores[i] = scores[start + i];
        }

        return (contractIds, matchScores);
    }

    /**
     * @dev Check if business can form team for contract
     */
    function canFormTeam(
        address _business,
        uint256 _contractId
    ) external view returns (bool canForm, string memory reason) {
        if (businesses[_business].status != BusinessStatus.Verified) {
            return (false, "Business not verified");
        }

        if (_contractId >= nextContractId) {
            return (false, "Contract not found");
        }

        if (contracts[_contractId].status != ContractStatus.Open) {
            return (false, "Contract not open");
        }

        if (contracts[_contractId].deadline <= block.timestamp) {
            return (false, "Contract deadline passed");
        }

        return (true, "");
    }
}
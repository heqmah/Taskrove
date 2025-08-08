// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "./ITaskRove.sol";

/**
 * @title TaskRoveStorage
 * @dev Storage contract for TaskRove platform
 */
contract TaskRoveStorage {
    // Role definitions
    bytes32 public constant MODERATOR_ROLE = keccak256("MODERATOR_ROLE");
    bytes32 public constant VERIFIER_ROLE = keccak256("VERIFIER_ROLE");
    bytes32 public constant EMERGENCY_ROLE = keccak256("EMERGENCY_ROLE");

    // EscrowAccount struct (internal to storage)
    struct EscrowAccount {
        uint256 contractId;
        uint256 totalAmount;
        uint256 releasedAmount;
        uint256 lockedAmount;
        mapping(uint256 => uint256) milestoneAllocations;
        bool isActive;
    }

    // Core state variables
    mapping(address => Business) public businesses;
    mapping(uint256 => ContractOpportunity) public contracts;
    mapping(uint256 => Team) public teams;
    mapping(uint256 => Milestone) public milestones;
    mapping(uint256 => Dispute) public disputes;
    mapping(uint256 => EscrowAccount) public escrowAccounts;

    // Index mappings for efficient queries
    mapping(address => uint256[]) public businessContracts;
    mapping(uint256 => uint256[]) public contractTeams;
    mapping(uint256 => uint256[]) public contractMilestones;
    mapping(address => uint256[]) public businessTeams;
    mapping(string => uint256[]) public skillBasedContracts;

    // Counters
    uint256 public nextContractId;
    uint256 public nextTeamId;
    uint256 public nextMilestoneId;
    uint256 public nextDisputeId;

    // Platform statistics
    uint256 public totalRegisteredBusinesses;
    uint256 public totalActiveContracts;
    uint256 public totalCompletedContracts;
    uint256 public totalValueProcessed;
    uint256 public platformFeeRate = 100; // 1% (basis points)
    uint256 public totalFeesCollected;

    // Security parameters
    uint256 public minContractValue = 100000000000000000; // 0.1 HBAR
    uint256 public maxContractValue = 1000000000000000000000; // 1000 HBAR
    uint256 public disputeResolutionTimeLimit = 604800; // 7 days in seconds
    uint256 public milestoneCompletionBuffer = 86400; // 1 day in seconds

    // Constants
    uint256 public constant PRECISION = 10000; // For percentage calculations

    // Custom errors
    error BusinessNotRegistered(address business);
    error BusinessNotVerified(address business);
    error ContractNotFound(uint256 contractId);
    error TeamNotFound(uint256 teamId);
    error MilestoneNotFound(uint256 milestoneId);
    error DisputeNotFound(uint256 disputeId);
    error UnauthorizedAccess();
    error InvalidContractValue(uint256 value);
    error InvalidTeamComposition();
    error InvalidMilestoneConfiguration();
    error InsufficientEscrowFunds(uint256 required, uint256 available);
    error ContractNotActive(uint256 contractId);
    error TeamNotActive(uint256 teamId);
    error MilestoneNotReady(uint256 milestoneId);
    error DisputeResolutionExpired(uint256 disputeId);
    error InvalidShareDistribution();

    // Modifiers
    modifier validContract(uint256 _contractId) {
        if (_contractId >= nextContractId) revert ContractNotFound(_contractId);
        _;
    }

    modifier validTeam(uint256 _teamId) {
        if (_teamId >= nextTeamId) revert TeamNotFound(_teamId);
        _;
    }

    modifier validMilestone(uint256 _milestoneId) {
        if (_milestoneId >= nextMilestoneId) revert MilestoneNotFound(_milestoneId);
        _;
    }

    modifier onlyRegisteredBusiness() {
        if (businesses[msg.sender].owner == address(0)) {
            revert BusinessNotRegistered(msg.sender);
        }
        _;
    }

    modifier onlyVerifiedBusiness() {
        if (businesses[msg.sender].status != BusinessStatus.Verified) {
            revert BusinessNotVerified(msg.sender);
        }
        _;
    }

    modifier onlyContractIssuer(uint256 _contractId) {
        if (contracts[_contractId].issuer != msg.sender) {
            revert UnauthorizedAccess();
        }
        _;
    }

    modifier onlyTeamMember(uint256 _teamId) {
        bool isMember = false;
        address[] memory members = teams[_teamId].members;
        for (uint256 i = 0; i < members.length; i++) {
            if (members[i] == msg.sender) {
                isMember = true;
                break;
            }
        }
        if (!isMember) revert UnauthorizedAccess();
        _;
    }

    /**
     * @dev Internal function to add contract to skill-based index
     */
    function _addContractToSkillIndex(uint256 _contractId, string[] memory _skills) internal {
        for (uint256 i = 0; i < _skills.length; i++) {
            skillBasedContracts[_skills[i]].push(_contractId);
        }
    }

    /**
     * @dev Internal function to add team to indices
     */
    function _addTeamToIndices(uint256 _teamId, uint256 _contractId, address[] memory _members) internal {
        contractTeams[_contractId].push(_teamId);
        for (uint256 i = 0; i < _members.length; i++) {
            businessTeams[_members[i]].push(_teamId);
        }
    }

    /**
     * @dev Internal function to add milestone to contract index
     */
    function _addMilestoneToContract(uint256 _milestoneId, uint256 _contractId) internal {
        contractMilestones[_contractId].push(_milestoneId);
    }

    /**
     * @dev Internal function to add contract to business index
     */
    function _addContractToBusiness(uint256 _contractId, address[] memory _members) internal {
        for (uint256 i = 0; i < _members.length; i++) {
            businessContracts[_members[i]].push(_contractId);
        }
    }
}
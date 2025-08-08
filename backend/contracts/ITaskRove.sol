// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

/**
 * @title ITaskRove
 * @dev Interface definitions for TaskRove platform
 */

// Enums
enum BusinessStatus { Pending, Verified, Suspended, Deactivated }
enum ContractStatus { Open, InProgress, Completed, Cancelled, Disputed }
enum MilestoneStatus { Pending, InProgress, Completed, Disputed }
enum DisputeStatus { Open, InReview, Resolved, Escalated }

// Structs
struct Business {
    address owner;
    string name;
    string description;
    string[] skills;
    uint256 capacity;
    BusinessStatus status;
    uint256 reputationScore;
    uint256 completedContracts;
    uint256 totalEarnings;
    uint256 registrationBlock;
    bytes32 verificationHash;
    bool isWomenOwned;
}

struct ContractOpportunity {
    uint256 contractId;
    address issuer;
    string title;
    string description;
    string[] requiredSkills;
    uint256 totalValue;
    uint256 maxTeamSize;
    uint256 deadline;
    ContractStatus status;
    uint256 createdBlock;
    bytes32 requirementsHash;
}

struct Team {
    uint256 teamId;
    uint256 contractId;
    address[] members;
    uint256[] memberShares;
    address leadBusiness;
    uint256 totalCapacity;
    uint256 proposalSubmissionBlock;
    bytes32 agreementHash;
    bool isActive;
}

struct Milestone {
    uint256 milestoneId;
    uint256 contractId;
    uint256 teamId;
    string description;
    uint256 value;
    uint256 deadline;
    MilestoneStatus status;
    uint256 completedBlock;
    bytes32 deliverableHash;
}

struct Dispute {
    uint256 disputeId;
    uint256 contractId;
    uint256 milestoneId;
    address complainant;
    address respondent;
    string reason;
    DisputeStatus status;
    uint256 createdBlock;
    uint256 resolvedBlock;
    address resolver;
    bytes32 evidenceHash;
}

interface ITaskRoveCore {
    // Core functions
    function registerBusiness(
        string calldata _name,
        string calldata _description,
        string[] calldata _skills,
        uint256 _capacity,
        bytes32 _verificationHash
    ) external;

    function postContract(
        string calldata _title,
        string calldata _description,
        string[] calldata _requiredSkills,
        uint256 _maxTeamSize,
        uint256 _deadline,
        bytes32 _requirementsHash
    ) external payable;

    function formTeam(
        uint256 _contractId,
        address[] calldata _members,
        uint256[] calldata _memberShares,
        bytes32 _agreementHash
    ) external;
}

interface ITaskRoveManagement {
    function verifyBusiness(address _business, bool _isWomenOwned) external;
    function awardContract(uint256 _contractId, uint256 _teamId) external;
    function createMilestones(
        uint256 _contractId,
        string[] calldata _descriptions,
        uint256[] calldata _values,
        uint256[] calldata _deadlines
    ) external;
    function releaseMilestonePayment(uint256 _milestoneId) external;
    function resolveDispute(uint256 _disputeId, bool _favorComplainant) external;
}

interface ITaskRoveView {
    function getBusiness(address _business) external view returns (
        string memory name,
        string memory description,
        string[] memory skills,
        uint256 capacity,
        BusinessStatus status,
        uint256 reputationScore,
        uint256 completedContracts,
        uint256 totalEarnings,
        bool isWomenOwned
    );

    function getContract(uint256 _contractId) external view returns (
        address issuer,
        string memory title,
        string memory description,
        string[] memory requiredSkills,
        uint256 totalValue,
        uint256 maxTeamSize,
        uint256 deadline,
        ContractStatus status
    );

    function getPlatformStats() external view returns (
        uint256 totalBusinesses,
        uint256 activeContracts,
        uint256 completedContracts,
        uint256 totalValue,
        uint256 feesCollected
    );
}
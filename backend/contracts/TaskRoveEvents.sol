// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

/**
 * @title TaskRoveEvents
 * @dev Event definitions for TaskRove platform
 */
contract TaskRoveEvents {
    
    // Business Events
    event BusinessRegistered(
        address indexed business, 
        string name, 
        uint256 indexed registrationBlock
    );
    
    event BusinessVerified(
        address indexed business, 
        address indexed verifier, 
        uint256 indexed verificationBlock
    );
    
    event BusinessProfileUpdated(
        address indexed business, 
        uint256 blockNumber
    );
    
    // Contract Events
    event ContractPosted(
        uint256 indexed contractId, 
        address indexed issuer, 
        string title, 
        uint256 totalValue
    );
    
    event FundsEscrowed(
        uint256 indexed contractId, 
        address indexed issuer, 
        uint256 amount
    );
    
    event ContractAwarded(
        uint256 indexed contractId, 
        uint256 indexed teamId, 
        address indexed issuer
    );
    
    // Team Events
    event TeamFormed(
        uint256 indexed teamId, 
        uint256 indexed contractId, 
        address indexed leadBusiness, 
        address[] members
    );
    
    event ProposalSubmitted(
        uint256 indexed teamId, 
        uint256 indexed contractId, 
        uint256 submissionBlock
    );
    
    // Milestone Events
    event MilestoneCreated(
        uint256 indexed milestoneId, 
        uint256 indexed contractId, 
        string description, 
        uint256 value
    );
    
    event MilestoneCompleted(
        uint256 indexed milestoneId, 
        uint256 indexed contractId, 
        uint256 completedBlock
    );
    
    // Payment Events
    event PaymentReleased(
        uint256 indexed contractId, 
        uint256 indexed milestoneId, 
        address indexed recipient, 
        uint256 amount
    );
    
    // Dispute Events
    event DisputeRaised(
        uint256 indexed disputeId, 
        uint256 indexed contractId, 
        address indexed complainant, 
        string reason
    );
    
    event DisputeResolved(
        uint256 indexed disputeId, 
        address indexed resolver, 
        uint256 resolutionBlock
    );
    
    // Admin Events
    event EmergencyAction(
        address indexed admin,
        string action,
        address indexed target,
        uint256 blockNumber
    );
    
    // General Events
    event ContractFunded(
        address indexed funder, 
        uint256 amount
    );
}
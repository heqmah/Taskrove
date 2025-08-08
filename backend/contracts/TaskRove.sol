// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import "./TaskRoveView.sol";

/**
 * @title TaskRove
 * @dev Main contract for TaskRove platform - Empowering Women-Led Business Collaboration
 * @notice This contract facilitates collaboration between women-owned businesses
 * through secure contract management, milestone-based payments, and reputation systems
 */
contract TaskRove is TaskRoveView, Ownable {
    
    /**
     * @dev Constructor to initialize the TaskRove platform
     * @param initialOwner The address that will own the contract and have admin privileges
     */
    constructor(address initialOwner) 
        Ownable(initialOwner) 
    {
        // Initialize roles
        _grantRole(DEFAULT_ADMIN_ROLE, initialOwner);
        _grantRole(MODERATOR_ROLE, initialOwner);
        _grantRole(VERIFIER_ROLE, initialOwner);
        _grantRole(EMERGENCY_ROLE, initialOwner);
    }

    /**
     * @dev Override supportsInterface to include all inherited interfaces
     */
    function supportsInterface(bytes4 interfaceId) 
        public 
        view 
        virtual 
        override(AccessControl) 
        returns (bool) 
    {
        return super.supportsInterface(interfaceId);
    }

    /**
     * @dev Get contract deployment information
     */
    function getDeploymentInfo() 
        external 
        view 
        returns (
            address contractOwner,
            address contractAddress,
            uint256 currentBlock,
            string memory version
        ) 
    {
        return (
            owner(),
            address(this),
            block.number,
            "1.0.0"
        );
    }

    /**
     * @dev Health check function to verify contract is operational
     */
    function healthCheck() 
        external 
        view 
        returns (
            bool isOperational,
            bool isPaused,
            uint256 contractBalance,
            uint256 totalBusinesses,
            uint256 totalContracts
        ) 
    {
        return (
            true,
            paused(),
            address(this).balance,
            totalRegisteredBusinesses,
            nextContractId
        );
    }

    /**
     * @dev Emergency function to change owner (only current owner)
     */
    function transferOwnership(address newOwner) 
        public 
        override 
        onlyOwner 
    {
        require(newOwner != address(0), "New owner cannot be zero address");
        
        // Grant admin role to new owner
        _grantRole(DEFAULT_ADMIN_ROLE, newOwner);
        
        // Revoke admin role from current owner
        _revokeRole(DEFAULT_ADMIN_ROLE, owner());
        
        // Transfer ownership
        super.transferOwnership(newOwner);
        
        emit EmergencyAction(msg.sender, "Ownership transferred", newOwner, block.number);
    }

    /**
     * @dev Renounce ownership (disabled for security)
     */
    function renounceOwnership() public pure override {
        revert("Ownership cannot be renounced");
    }

    /**
     * @dev Function to handle direct ETH/HBAR deposits
     */
    receive() external payable {
        emit ContractFunded(msg.sender, msg.value);
    }

    /**
     * @dev Fallback function
     */
    fallback() external {
        revert("Function not found");
    }
}
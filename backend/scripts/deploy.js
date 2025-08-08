// scripts/deploy.js - TaskRove Platform Deployment Script
const { ethers } = require("hardhat");

async function main() {
    console.log("🚀 Starting TaskRove Platform Deployment...\n");

    // Get the deployer account
    const [deployer] = await ethers.getSigners();
    console.log("📋 Deploying contracts with account:", deployer.address);
    
    try {
        const balance = await ethers.provider.getBalance(deployer.address);
        console.log("💰 Account balance:", ethers.formatEther(balance), "HBAR\n");
    } catch (error) {
        console.log("💰 Account balance: Unable to fetch\n");
    }

    try {
        // Deploy TaskRove main contract
        console.log("🔨 Deploying TaskRove contract...");
        const TaskRove = await ethers.getContractFactory("TaskRove");
        
        // Deploy with deployer as initial owner
        console.log("⏳ Deployment in progress...");
        const taskRove = await TaskRove.deploy(deployer.address);
        
        console.log("⏳ Waiting for deployment confirmation...");
        await taskRove.waitForDeployment();

        const taskRoveAddress = await taskRove.getAddress();
        console.log("✅ TaskRove deployed to:", taskRoveAddress);

        // Verify deployment by calling a view function
        console.log("\n🧪 Verifying deployment...");
        try {
            const platformInfo = await taskRove.getPlatformInfo();
            console.log("📊 Platform Name:", platformInfo[0]);
            console.log("📊 Platform Version:", platformInfo[1]);
            console.log("📊 Platform Description:", platformInfo[2]);
        } catch (error) {
            console.log("⚠  Platform info verification failed:", error.message);
        }

        // Check initial configuration
        console.log("\n📈 Initial Platform Statistics:");
        try {
            const stats = await taskRove.getPlatformStats();
            console.log("   - Total Businesses:", stats[0].toString());
            console.log("   - Active Contracts:", stats[1].toString());
            console.log("   - Completed Contracts:", stats[2].toString());
            console.log("   - Total Value Processed:", ethers.formatEther(stats[3]), "HBAR");
            console.log("   - Platform Fees Collected:", ethers.formatEther(stats[4]), "HBAR");
        } catch (error) {
            console.log("⚠  Stats verification failed:", error.message);
        }

        // Check security parameters
        console.log("\n🔒 Security Configuration:");
        try {
            console.log("   - Min Contract Value:", ethers.formatEther(await taskRove.minContractValue()), "HBAR");
            console.log("   - Max Contract Value:", ethers.formatEther(await taskRove.maxContractValue()), "HBAR");
            console.log("   - Platform Fee Rate:", (await taskRove.platformFeeRate()).toString(), "basis points (100 = 1%)");
        } catch (error) {
            console.log("⚠  Security config verification failed:", error.message);
        }

        // Check role assignments
        console.log("\n👥 Role Assignments:");
        try {
            const DEFAULT_ADMIN_ROLE = await taskRove.DEFAULT_ADMIN_ROLE();
            const MODERATOR_ROLE = await taskRove.MODERATOR_ROLE();
            const VERIFIER_ROLE = await taskRove.VERIFIER_ROLE();
            const EMERGENCY_ROLE = await taskRove.EMERGENCY_ROLE();

            console.log("   - Default Admin:", await taskRove.hasRole(DEFAULT_ADMIN_ROLE, deployer.address) ? "✅" : "❌");
            console.log("   - Moderator:", await taskRove.hasRole(MODERATOR_ROLE, deployer.address) ? "✅" : "❌");
            console.log("   - Verifier:", await taskRove.hasRole(VERIFIER_ROLE, deployer.address) ? "✅" : "❌");
            console.log("   - Emergency:", await taskRove.hasRole(EMERGENCY_ROLE, deployer.address) ? "✅" : "❌");
        } catch (error) {
            console.log("⚠  Role verification failed:", error.message);
        }

        // Test health check
        console.log("\n🏥 Running health check...");
        try {
            const healthCheck = await taskRove.healthCheck();
            console.log("   - Operational:", healthCheck[0] ? "✅" : "❌");
            console.log("   - Paused:", healthCheck[1] ? "⏸" : "▶");
            console.log("   - Contract Balance:", ethers.formatEther(healthCheck[2]), "HBAR");
            console.log("   - Total Businesses:", healthCheck[3].toString());
            console.log("   - Total Contracts:", healthCheck[4].toString());
        } catch (error) {
            console.log("⚠  Health check failed:", error.message);
        }

        console.log("\n🎉 TaskRove Platform Deployment Completed Successfully!");
        console.log("📋 Contract Address:", taskRoveAddress);
        console.log("👤 Owner Address:", deployer.address);
        
        // Save deployment information
        const deploymentInfo = {
            network: "Hedera Testnet",
            contractAddress: taskRoveAddress,
            owner: deployer.address,
            timestamp: new Date().toISOString(),
            blockNumber: "N/A" // Hedera doesn't use traditional block numbers
        };

        console.log("\n📝 Deployment Summary:");
        console.log(JSON.stringify(deploymentInfo, null, 2));

        // Instructions for next steps
        console.log("\n📚 Next Steps:");
        console.log("1. 🚀 Begin registering businesses using registerBusiness()");
        console.log("2. 👥 Set up additional moderators and verifiers using grantRole()");
        console.log("3. 📋 Start posting contracts using postContract()");
        console.log("4. 🤝 Enable team formation and collaboration");
        console.log("5. 🔍 Verify contract on HashScan: https://hashscan.io/testnet/");

        console.log("\n🔗 Important Contract Methods:");
        console.log("- registerBusiness(name, description, skills[], capacity, verificationHash)");
        console.log("- verifyBusiness(businessAddress, isWomenOwned) [VERIFIER_ROLE]");
        console.log("- postContract{value}(title, description, skills[], maxTeamSize, deadline, requirementsHash)");
        console.log("- formTeam(contractId, members[], shares[], agreementHash)");
        console.log("- createMilestones(contractId, descriptions[], values[], deadlines[])");
        console.log("- releaseMilestonePayment(milestoneId)");

        console.log("\n🔒 Admin Functions:");
        console.log("- grantRole(role, account) - Grant roles to users");
        console.log("- updatePlatformFeeRate(newRate) - Update platform fees");
        console.log("- pause() / unpause() - Emergency controls");
        console.log("- withdrawFees(amount, recipient) - Withdraw platform fees");

        return {
            contractAddress: taskRoveAddress,
            deploymentInfo
        };

    } catch (error) {
        console.error("❌ Deployment failed:", error.message);
        
        if (error.code === 'INSUFFICIENT_FUNDS') {
            console.error("💸 Insufficient funds for deployment. Please fund the deployer account.");
        } else if (error.code === 'NETWORK_ERROR') {
            console.error("🌐 Network error. Please check your connection and try again.");
        } else if (error.message.includes('contract code size')) {
            console.error("📏 Contract too large. Consider further optimization.");
        } else {
            console.error("🔍 Full error:", error);
        }
        
        throw error;
    }
}

// Run deployment if this script is executed directly
if (require.main === module) {
    main()
        .then(() => {
            console.log("\n✨ Deployment script completed successfully!");
            process.exit(0);
        })
        .catch((error) => {
            console.error("\n💥 Deployment script failed:", error.message);
            process.exit(1);
        });
}

module.exports = { main };
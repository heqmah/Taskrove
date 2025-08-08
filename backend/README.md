# TaskRove Platform

> Empowering Women-Led Business Collaboration through Blockchain Technology

TaskRove is a decentralized platform built on Ethereum/Hedera that facilitates secure collaboration between women-owned businesses through smart contract management, milestone-based payments, and reputation systems.

##  Overview

TaskRove creates an ecosystem where women-owned businesses can:
- Register and verify their business credentials
- Post and discover contract opportunities
- Form collaborative teams for projects
- Execute milestone-based project delivery
- Build reputation through successful collaborations
- Resolve disputes through decentralized governance

## Architecture

The platform consists of several interconnected smart contracts:

### Core Contracts

- **TaskRove.sol** - Main contract orchestrating the entire platform
- **TaskRoveCore.sol** - Core business logic for registrations, contracts, and teams
- **TaskRoveManagement.sol** - Administrative functions and contract lifecycle management
- **TaskRoveView.sol** - Read-only functions for querying platform data
- **TaskRoveStorage.sol** - Centralized storage definitions
- **TaskRoveEvents.sol** - Event definitions for platform activities
- **ITaskRove.sol** - Interface definitions

## Key Features

### Business Registration & Verification
- **Self-Registration**: Businesses can register with skills, capacity, and verification documentation
- **Multi-Stage Verification**: Verifiers confirm business legitimacy and women-ownership status
- **Profile Management**: Update business information, skills, and capacity over time

### Contract Opportunity Management
- **Contract Posting**: Post detailed project opportunities with skill requirements
- **Escrow System**: Automatic fund escrow upon contract posting
- **Smart Matching**: Algorithm-based matching between businesses and opportunities
- **Team Formation**: Collaborate with other businesses to form project teams

###  Milestone-Based Execution
- **Milestone Creation**: Break projects into manageable, trackable milestones
- **Progress Tracking**: Monitor project advancement through completion states
- **Automated Payments**: Release payments upon milestone completion
- **Quality Assurance**: Built-in review and approval processes

###  Dispute Resolution
- **Multi-Party Disputes**: Handle conflicts between any platform participants
- **Evidence Submission**: Secure, hash-based evidence recording
- **Moderated Resolution**: Professional mediators resolve complex disputes
- **Escalation Process**: Multi-tier dispute handling for complex cases

###  Reputation & Analytics
- **Dynamic Reputation Scoring**: Track business performance over time
- **Completion Statistics**: Monitor contract success rates
- **Earnings Tracking**: Transparent financial performance metrics
- **Platform Analytics**: Comprehensive ecosystem insights

## Getting Started

### Prerequisites

- Node.js (v16+)
- Hardhat or Truffle
- MetaMask or compatible Web3 wallet
- Sufficient ETH/HBAR for gas fees

### Installation

```bash
# Clone the repository
git clone repository

cd taskrove-platform

# Install dependencies
npm install

# Copy environment configuration
cp .env.example .env
# Edit .env with your configuration

# Compile contracts
npx hardhat compile

# Run tests
npm test

# Deploy to local network
npx hardhat node
npx hardhat run scripts/deploy.js --network localhost
```

### Environment Configuration

Create a `.env` file with the following variables:

```env
PRIVATE_KEY=your_private_key_here
INFURA_PROJECT_ID=your_infura_project_id
ETHERSCAN_API_KEY=your_etherscan_api_key
HEDERA_ACCOUNT_ID=your_hedera_account_id
HEDERA_PRIVATE_KEY=your_hedera_private_key
```

## Usage Guide

### For Business Owners

#### 1. Register Your Business
```solidity
// Register a new women-owned business
taskRove.registerBusiness(
    "Your Business Name",
    "Business description and services offered",
    ["skill1", "skill2", "skill3"], // Your business skills
    100, // Your capacity (projects you can handle)
    verificationHash // Hash of verification documents
);
```

#### 2. Discover Opportunities
```solidity
// Get matching contracts based on your skills
(uint256[] memory contractIds, uint256[] memory matchScores) = 
    taskRove.getMatchingContracts(businessAddress, 0, 10);
```

#### 3. Form Teams
```solidity
// Collaborate with other businesses
address[] memory teamMembers = [business1, business2, business3];
uint256[] memory shares = [4000, 3000, 3000]; // Percentage shares (40%, 30%, 30%)

taskRove.formTeam(
    contractId,
    teamMembers,
    shares,
    agreementHash
);
```

### For Contract Issuers

#### 1. Post Contract Opportunities
```solidity
// Post a new project opportunity
taskRove.postContract{value: contractValue}(
    "Project Title",
    "Detailed project description",
    ["required_skill1", "required_skill2"],
    5, // Maximum team size
    deadline,
    requirementsHash
);
```

#### 2. Award Contracts
```solidity
// Award contract to the best team
taskRove.awardContract(contractId, selectedTeamId);
```

#### 3. Create Milestones
```solidity
// Break project into milestones
string[] memory descriptions = ["Phase 1", "Phase 2", "Final Delivery"];
uint256[] memory values = [300000, 400000, 300000]; // Wei amounts
uint256[] memory deadlines = [deadline1, deadline2, deadline3];

taskRove.createMilestones(contractId, descriptions, values, deadlines);
```

## 🔧 Smart Contract API

### Core Functions

#### Business Management
- `registerBusiness()` - Register a new business
- `updateBusinessProfile()` - Update business information
- `verifyBusiness()` - Verify business credentials (verifiers only)

#### Contract Lifecycle
- `postContract()` - Create new contract opportunity
- `formTeam()` - Form collaborative teams
- `awardContract()` - Award contract to selected team
- `createMilestones()` - Define project milestones

#### Execution & Payments
- `completeMilestone()` - Mark milestone as completed
- `releaseMilestonePayment()` - Release escrowed payments
- `completeContract()` - Finalize contract completion

#### Dispute Resolution
- `raiseDispute()` - File a dispute
- `resolveDispute()` - Resolve dispute (moderators only)
- `escalateDispute()` - Escalate complex disputes

### View Functions

#### Business Queries
- `getBusiness()` - Get business details
- `getBusinessContracts()` - Get business's contract history
- `calculateMatchScore()` - Calculate skill match percentage

#### Contract Queries
- `getContract()` - Get contract details
- `getContractTeams()` - Get teams for a contract
- `getContractMilestones()` - Get contract milestones

#### Platform Analytics
- `getPlatformStats()` - Get overall platform statistics
- `getLeaderboard()` - Get top-performing businesses

##  Security Features

### Access Control
- **Role-Based Permissions**: Different roles (Admin, Moderator, Verifier, Emergency)
- **Multi-Signature Requirements**: Critical operations require multiple approvals
- **Time-Locked Operations**: Delays for sensitive administrative functions

### Financial Security
- **Escrow Protection**: Funds held securely until milestone completion
- **Reentrancy Guards**: Protection against reentrancy attacks
- **Overflow Protection**: SafeMath for all arithmetic operations
- **Emergency Controls**: Circuit breakers for unusual conditions

### Data Integrity
- **Hash-Based Verification**: Document and agreement integrity
- **Immutable Records**: Blockchain-based audit trail
- **Event Logging**: Comprehensive activity tracking

##  Governance Model

### Roles & Responsibilities

#### **Admin (DEFAULT_ADMIN_ROLE)**
- Platform configuration management
- Role assignment and revocation
- Fee structure updates
- Emergency protocol activation

#### **Verifier (VERIFIER_ROLE)**
- Business verification and validation
- Women-ownership confirmation
- Credential authentication

#### **Moderator (MODERATOR_ROLE)**
- Dispute resolution
- Business suspension/reactivation
- Community guideline enforcement

#### **Emergency (EMERGENCY_ROLE)**
- Contract emergency stops
- Dispute escalation
- Critical security responses

### Dispute Resolution Process

1. **Filing**: Any party can file a dispute with evidence
2. **Review**: Moderators review submitted evidence
3. **Resolution**: Decision made based on platform guidelines
4. **Appeal**: Complex cases can be escalated
5. **Implementation**: Resolution automatically executed

## Tokenomics & Fees

### Platform Fees
- **Contract Posting**: No fee (encourage opportunity creation)
- **Milestone Completion**: 2-5% platform fee (configurable)
- **Dispute Resolution**: Fixed fee for filing disputes

### Fee Distribution
- **Platform Development**: 60%
- **Community Rewards**: 25%
- **Dispute Resolution**: 10%
- **Emergency Fund**: 5%

##  Analytics & Metrics

### Business Metrics
- **Reputation Score**: Dynamic scoring based on performance
- **Completion Rate**: Percentage of successfully completed projects
- **Average Rating**: Client satisfaction scores
- **Total Earnings**: Lifetime platform earnings

### Platform Metrics
- **Total Businesses**: Registered women-owned businesses
- **Active Contracts**: Currently running projects
- **Total Value**: Cumulative value processed
- **Success Rate**: Platform-wide project success rate

```

### Security Audits
- Automated security scanning with Slither
- Manual code review processes
- Third-party security audits
- Bug bounty programs

```

### Network Configurations

#### Ethereum
- **Mainnet**: Contract address: `0x...`
- **Goerli**: Contract address: `0x...`
- **Sepolia**: Contract address: `0x...`

#### Hedera
- **Mainnet**: Contract address: `0x...`
- **Testnet**: Contract address: `0x...`

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add/update tests
5. Submit a pull request

### Code Standards
- Follow Solidity style guide
- Maintain test coverage above 90%
- Include comprehensive documentation
- Use semantic versioning

## 📚 Documentation

### Additional Resources
- [Smart Contract Documentation](docs/contracts/)
- [API Reference](docs/api/)
- [Frontend Integration Guide](docs/frontend/)
- [Security Best Practices](docs/security/)

### Community
- [Discord Server](https://discord.gg/taskrove)
- [Telegram Channel](https://t.me/taskrove)
- [Medium Blog](https://medium.com/@taskrove)
- [Twitter](https://twitter.com/taskrove)

## 🔄 Roadmap

### Phase 1 (Current) - Core Platform
- [x] Business registration and verification
- [x] Contract posting and team formation
- [x] Milestone-based execution
- [x] Basic dispute resolution

### Phase 2 - Enhanced Features
- [ ] Advanced reputation algorithms
- [ ] Multi-chain support
- [ ] Mobile application
- [ ] AI-powered matching

### Phase 3 - Ecosystem Expansion
- [ ] Integration with traditional payment systems
- [ ] B2B marketplace features
- [ ] Educational resources and training
- [ ] Partnership with women business organizations

### Phase 4 - Global Scale
- [ ] Multi-language support
- [ ] Regional compliance features
- [ ] Advanced analytics dashboard
- [ ] Enterprise solutions

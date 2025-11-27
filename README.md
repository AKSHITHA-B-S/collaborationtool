🚀 CollaborationTool – On-Chain Collaboration & Messaging

A simple and transparent way for users to post updates, messages, or collaboration notes directly on the blockchain.
This smart contract ensures that contributions are stored immutably, timestamped, and publicly accessible—perfect for decentralized collaboration, logging, or community interaction.

📌 Project Description

CollaborationTool is a minimalistic smart contract that allows anyone to submit an on-chain message.
Each message includes:

The sender’s wallet address

The content they posted

A blockchain timestamp

This creates a permanent, tamper-proof communication log ideal for decentralized apps (dApps), team collaborations, or blockchain-based projects that require transparency.

🛠️ What It Does

Accepts public messages from any user

Stores all messages permanently on the blockchain

Allows reading messages by index

Emits events so frontends can react to new updates

Makes the entire update history easy to access and verify

✨ Features
✔️ Public Update Posting

Anyone can call addUpdate() and publish a message that becomes part of the permanent history.

✔️ Immutable Update Storage

Each update is stored in a structured format including sender, message, and timestamp.

✔️ Easy Frontend Integration

The contract emits a NewUpdate event—perfect for real-time UI updates.

✔️ Read-Only Helper Functions

getUpdateCount() → returns the number of updates

getUpdate(index) → returns the details of any update

🔗 Deployed Smart Contract Link

XXX

📄 Smart Contract Code
//paste your code
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CollaborationTool {

    // Stores each message or update
    struct Update {
        address user;      // Who added it
        string message;    // The content
        uint256 timestamp; // When it was added
    }

    // Array to store all updates
    Update[] public updates;

    // Event to notify frontend
    event NewUpdate(address indexed user, string message, uint256 timestamp);

    // Public function for anyone to add a message
    function addUpdate(string calldata _message) public {
        updates.push(
            Update({
                user: msg.sender,
                message: _message,
                timestamp: block.timestamp
            })
        );

        emit NewUpdate(msg.sender, _message, block.timestamp);
    }

    // Helper function: returns how many updates exist
    function getUpdateCount() public view returns (uint256) {
        return updates.length;
    }

    // Returns a specific update by index
    function getUpdate(uint256 index) public view returns (address, string memory, uint256) {
        require(index < updates.length, "Index out of range");
        Update storage update = updates[index];
        return (update.user, update.message, update.timestamp);
    }
}


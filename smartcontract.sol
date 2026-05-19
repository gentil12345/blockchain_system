// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

contract Voting {

    // Admin address
    address public admin;

    // Candidate structure
    struct Candidate {
        uint id;
        string name;
        uint voteCount;
    }

    // Total candidates count
    uint public candidatesCount;

    // Store candidates
    mapping(uint => Candidate) public candidates;

    // Prevent double voting
    mapping(address => bool) public voters;

    // Events
    event CandidateAdded(uint id, string name);

    event Voted(address voter, uint candidateId);

    // Constructor
    constructor() {
        admin = msg.sender;
    }

    // Only admin modifier
    modifier onlyAdmin() {
        require(
            msg.sender == admin,
            "Only admin can perform this action"
        );
        _;
    }

    // Add candidate (Admin only)
    function addCandidate(
        string memory _name
    )
        public
        onlyAdmin
    {

        candidatesCount++;

        candidates[candidatesCount] = Candidate(
            candidatesCount,
            _name,
            0
        );

        emit CandidateAdded(
            candidatesCount,
            _name
        );
    }

    // Vote function
    function vote(uint _candidateId) public {

        // Prevent double voting
        require(
            !voters[msg.sender],
            "You have already voted"
        );

        // Validate candidate
        require(
            _candidateId > 0 &&
            _candidateId <= candidatesCount,
            "Invalid candidate ID"
        );

        // Mark voter as voted
        voters[msg.sender] = true;

        // Increase vote count
        candidates[_candidateId].voteCount++;

        emit Voted(
            msg.sender,
            _candidateId
        );
    }

    // Get candidate details
    function getCandidate(
        uint _id
    )
        public
        view
        returns (
            uint,
            string memory,
            uint
        )
    {

        Candidate memory c = candidates[_id];

        return (
            c.id,
            c.name,
            c.voteCount
        );
    }
}
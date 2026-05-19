const contractAddress = "0x0d09d156D396b672d7e40c09Df2f25eBCdd0b362";

const abi = [
    {
        "inputs": [{ "internalType": "string", "name": "_name", "type": "string" }],
        "name": "addCandidate",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "uint256", "name": "_candidateId", "type": "uint256" }],
        "name": "vote",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "candidatesCount",
        "outputs": [{ "internalType": "uint256", "type": "uint256" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "uint256", "name": "_id", "type": "uint256" }],
        "name": "getCandidate",
        "outputs": [
            { "internalType": "uint256", "type": "uint256" },
            { "internalType": "string", "type": "string" },
            { "internalType": "uint256", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];

let provider;
let signer;
let contract;

// CONNECT WALLET
async function connectWallet() {
    if (!window.ethereum) {
        alert("Please install MetaMask");
        return;
    }

    await window.ethereum.request({ method: "eth_requestAccounts" });

    provider = new ethers.providers.Web3Provider(window.ethereum);
    signer = provider.getSigner();

    contract = new ethers.Contract(contractAddress, abi, signer);

    const address = await signer.getAddress();

    document.getElementById("account").innerText =
        "Connected: " + address;
}

// ADD CANDIDATE
async function addCandidate() {
    if (!contract) return alert("Connect wallet first");

    const name = document.getElementById("candidateName").value;

    if (!name) return alert("Enter candidate name");

    try {
        const tx = await contract.addCandidate(name);
        await tx.wait();

        alert("Candidate Added");
    } catch (err) {
        console.log(err);
        alert("Only admin can add candidates");
    }
}

// VOTE
async function vote() {
    if (!contract) return alert("Connect wallet first");

    const id = document.getElementById("candidateId").value;

    if (!id) return alert("Enter candidate ID");

    try {
        const tx = await contract.vote(id);
        await tx.wait();

        alert("Vote Submitted");
    } catch (err) {
        console.log(err);
        alert("Voting failed (maybe already voted or invalid ID)");
    }
}

// LOAD RESULTS
async function loadCandidates() {
    if (!contract) return alert("Connect wallet first");

    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    const count = await contract.candidatesCount();

    for (let i = 1; i <= count; i++) {
        const c = await contract.getCandidate(i);

        resultsDiv.innerHTML += `
            <div>
                <h3>${c[1]}</h3>
                <p>ID: ${c[0]}</p>
                <p>Votes: ${c[2]}</p>
                <hr>
            </div>
        `;
    }
}
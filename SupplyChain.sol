// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

contract SupplyChain {
    struct Product {
        uint256 id;
        string name;
        string details;
        address currentOwner;
        uint256 createdAt;
        bool exists;
    }

    mapping(uint256 => address[]) private _history;
    mapping(uint256 => Product) private _products;

    event ProductRegistered(uint256 indexed id, string name, address indexed owner);
    event OwnershipTransferred(uint256 indexed id, address indexed from, address indexed to);

    modifier productExists(uint256 id) {
        require(_products[id].exists, "Product does not exist");
        _;
    }

    modifier onlyOwner(uint256 id) {
        require(_products[id].currentOwner == msg.sender, "Not product owner");
        _;
    }

    function registerProduct(
        uint256 id,
        string calldata name,
        string calldata details
    ) external {
        require(!_products[id].exists, "Product already exists");
        _products[id] = Product({
            id: id,
            name: name,
            details: details,
            currentOwner: msg.sender,
            createdAt: block.timestamp,
            exists: true
        });
        _history[id].push(msg.sender);
        emit ProductRegistered(id, name, msg.sender);
    }

    function transferOwnership(uint256 id, address newOwner)
        external
        productExists(id)
        onlyOwner(id)
    {
        require(newOwner != address(0), "Invalid new owner");
        address from = _products[id].currentOwner;
        _products[id].currentOwner = newOwner;
        _history[id].push(newOwner);
        emit OwnershipTransferred(id, from, newOwner);
    }

    function getProduct(uint256 id)
        external
        view
        productExists(id)
        returns (
            string memory name,
            string memory details,
            address currentOwner,
            uint256 createdAt
        )
    {
        Product memory p = _products[id];
        return (p.name, p.details, p.currentOwner, p.createdAt);
    }

    function getHistory(uint256 id)
        external
        view
        productExists(id)
        returns (address[] memory)
    {
        return _history[id];
    }
}

import { MerkleTree } from 'merkletreejs';
import keccak256 from 'keccak256';

// Lista de direcciones que pueden mintear (incluye la tuya aquí)
const whitelistedAddresses = [
  '0x68905da737e5a11E3A93AB6CeC2eA8b145fce961',
  '0xd53aD32aE97Ce7E5636D65C9db8517c1CBcE7a2D',
  '0x48F369372100Eabda0969F1b2C8cD99325B83D33',
  '0x5B023AaaBcBAE32114F2fc7FAeCF77f598Da97b4',
  '0x6f7D2051944b7653cCE7fE21D11b230D9b46cC58',
  '0xbC393F45D0B4e70F42b70b5197A8b6d252beC685'
  // Asegúrate de incluir tu dirección en esta lista
];

// Crear nodos hoja y árbol
const leafNodes = whitelistedAddresses.map(addr => keccak256(addr));
const merkleTree = new MerkleTree(leafNodes, keccak256, { sortPairs: true });

export function getMerkleRoot() {
  return merkleTree.getHexRoot();
}

export function getMerkleProof(address: string) {
  if (!whitelistedAddresses.includes(address)) {
    console.error('¡Dirección no está en la whitelist!', address);
    return [];
  }
  
  const leaf = keccak256(address);
  const proof = merkleTree.getHexProof(leaf);
  
  return proof;
}

export function isAddressInWhitelist(address: string) {
  return whitelistedAddresses.includes(address);
}
import { Groth16Proof, PublicSignals } from 'snarkjs';

export class SnarkProofResponseDto {
  proof: Groth16Proof;
  publicSignals: PublicSignals;
}

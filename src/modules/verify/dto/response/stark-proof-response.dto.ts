export class StarkProofResponseDto {
  proof: string; // base64-encoded serialized STARK proof
  generationTimeMs: number;
}

import { ClientTimingDto } from './client-timing.dto';
import { IsArray, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class SnarkProofDto {
  @IsArray()
  pi_a: string[];

  @IsArray({ each: true })
  pi_b: string[][];

  @IsArray()
  pi_c: string[];

  @IsString()
  protocol: string;

  @IsString()
  curve: string;
}

export class VerifySnarkDto extends ClientTimingDto {
  @ApiProperty({
    example: {
      pi_a: [
        '11415901101243261378261551061152131012120384774941415274043578968781593863174',
        '12537923017428648518811423367957587446618450674760806622456642356871386682820',
        '1',
      ],
      pi_b: [
        [
          '21232853207367127917671420055252130349153733387757892742005352755647528805204',
          '19848482856470301884140338763977336011989786441036460337067843202457653273160',
        ],
        [
          '10087076632117816720567175395701319936989182830854096176502389946541328252642',
          '10614756415650239692826372029382845943838872324915966092253185946563795022067',
        ],
        ['1', '0'],
      ],
      pi_c: [
        '7568103833263253942642923304721179479498474943445898711295353877962430765075',
        '3096708164746823568395198714094430588237245291556169549455129806983551869762',
        '1',
      ],
      protocol: 'groth16',
      curve: 'bn128',
    },
  })
  @ValidateNested()
  @Type(() => SnarkProofDto)
  @IsNotEmpty()
  proof: SnarkProofDto;

  @ApiProperty({ example: ['1', '2026', '2', '28'] })
  @IsArray()
  @IsNotEmpty()
  publicSignals: string[];
}

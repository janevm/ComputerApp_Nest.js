import { Injectable } from '@nestjs/common';
import { PowerService } from '../power/power.service.js';

@Injectable()
export class DiskService {
  constructor(private  powerService: PowerService) {}


getData():string {
    console.log('Drawing 5 watts of power from Power Service');
    this.powerService.supplyPower(5);
    return 'Disk data';
}}
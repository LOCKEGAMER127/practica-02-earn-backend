import { Body, Controller, Get, Param, Post, Put, Delete } from '@nestjs/common';
import { Hotel } from './model/hoteles';
import { CreateHotelesDto } from './dto/create-hoteles.dto';
import { HotelesService } from './hotel.service';

@Controller('hoteles')
export class HotelesController {

    constructor(private hotelesService: HotelesService){
    }
    
    @Get()
    getAll(): Hotel[] {
        return this.hotelesService.getAll();
    }

    @Get(':id')
    getOne(@Param('id') id: number): Hotel {
        return this.hotelesService.getHotelById(id);
    }

    @Post()
    create(@Body() nuevoHotel: CreateHotelesDto): Hotel {
        return this.hotelesService.createHotel(nuevoHotel);
    }

    @Put(':id')
    update(
        @Param('id') id: number,
        @Body() hotelActualizado: CreateHotelesDto
    ): Hotel {
        return this.hotelesService.updateHotel(id, hotelActualizado);
    }

    @Delete(':id')
    delete(@Param('id') id: number): void {
        this.hotelesService.deleteHotel(id);
    }
}
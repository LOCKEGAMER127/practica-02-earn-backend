import { Injectable } from '@nestjs/common';
import { Hotel } from './model/hoteles';
import { CreateHotelesDto } from './dto/create-hoteles.dto';

@Injectable()
export class HotelesService {

    private hoteles: Hotel[] = [];
    private idContador: number = 1;

    // crear hotel
    createHotel(nuevoHotel: CreateHotelesDto): Hotel {
        const hotel: Hotel = {
            id: this.idContador,
            nombre: nuevoHotel.nombre,
            cuidad: nuevoHotel.cuidad,
            estrellas: nuevoHotel.estrellas,
            telefono: nuevoHotel.telefono
        };

        this.hoteles.push(hotel);
        this.idContador += 1;
        return hotel;
    }

    getAll(): Hotel[] {
        return this.hoteles;
    }

    getHotelById(id: number): Hotel {
        return this.hoteles.find((hotel) => hotel.id == id)!;
    }

    updateHotel(id: number, hotel: CreateHotelesDto): Hotel {
        const hotelUpdate = this.getHotelById(id);

        if (hotelUpdate) {
            hotelUpdate.nombre = hotel.nombre;
            hotelUpdate.cuidad = hotel.cuidad;
            hotelUpdate.estrellas = hotel.estrellas;
            hotelUpdate.telefono = hotel.telefono;
        }

        return hotelUpdate;
    }

    deleteHotel(id: number): void {
        this.hoteles = this.hoteles.filter((hotel) => hotel.id != id);
    }
}
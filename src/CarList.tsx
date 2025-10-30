import { useEffect, useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import type { Car } from './types';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import CarTable from "./CarTable";
import { Stack } from "@mui/material";

function CarList() {
    const [car, setCar] = useState<Car>({id: '', brand: '', model: '', color: '', fuel: '', modelYear: 0, price: 0});
    const [cars, setCars] = useState<Car[]>([]);

        
    const addCar = () => {
        if (!car.brand || !car.model || !car.color || !car.fuel || !car.modelYear || !car.price) {
            alert("Enter values first!");
        } 
        else {
            setCars([...cars, { ...car, id: uuidv4() }]);
            setCar({ id: '', brand: '', model: '', color: '', fuel: '', modelYear: 0, price: 0 });
        }
    };

    const deleteCar = (id: string) => {
        setCars(cars.filter(car => car.id !== id));
    };

    useEffect(() => {
        fetch('https://car-rest-service-carshop.2.rahtiapp.fi/cars')
          .then(response => {
            if (!response.ok) throw new Error("Failed to fetch cars");
            return response.json();
          })
          .then(data => {
            if (data._embedded && data._embedded.cars) {
              const carsWithId = data._embedded.cars.map((c: any) => ({
                ...c,
                id: c._links.self.href.split('/').pop(), 
              }));
              setCars(carsWithId);
            } else {
              console.error("Unexpected data format:", data);
            }
          })
          .catch(error => console.error("Error fetching car data:", error));
      }, []);

    return (
        <>
           <Stack
                mt={2}
                mb={3}  
                direction="row"
                spacing={2}
                justifyContent="center"
                alignItems="center"
                flexWrap="wrap"
                sx={{ width: "100%", px: 2 }}
            >
                <TextField
                    label="Brand"
                    onChange={event => setCar({ ...car, brand: event.target.value })}
                    value={car.brand}
                    required
                />
                <TextField
                    label="Model"
                    onChange={event => setCar({ ...car, model: event.target.value })}
                    value={car.model}
                    required
                />
                <TextField
                    label="Color"
                    onChange={event => setCar({ ...car, color: event.target.value })}
                    value={car.color}
                    required
                />
                <TextField
                    label="Fuel"
                    onChange={event => setCar({ ...car, fuel: event.target.value })}
                    value={car.fuel}
                    required
                />
                <TextField
                    label="Model Year"
                    type="number"
                    onChange={event => setCar({ ...car, modelYear: Number(event.target.value) })}
                    value={car.modelYear}
                    required
                />
                <TextField
                    label="Price (€)"
                    type="number"
                    onChange={event => setCar({ ...car, price: Number(event.target.value) })}
                    value={car.price}
                    required
                />
                <Button variant="contained" onClick={addCar}>
                Add Car
                </Button>
            </Stack>
          <CarTable cars={cars} handleDelete={deleteCar} />
        </>
      );
      
}

export default CarList;
export type Car = {
    id: string; 
    brand: string;
    model: string;
    color: string;
    fuel: string;
    modelYear: number;
    price: number;
}

export type CarTableProps = {
    cars: Car[];
    handleDelete: (id: string) => void;
  }


import type { GridColDef } from "@mui/x-data-grid";
import type { GridRowParams } from "@mui/x-data-grid";
import DeleteIcon from '@mui/icons-material/Delete';
import { GridActionsCellItem, GridToolbar } from "@mui/x-data-grid";
import type { Car, CarTableProps } from './types';
import { DataGrid } from '@mui/x-data-grid';



function CarTable(props: CarTableProps) {

    const handleRowEdit = async (updatedRow: Car, oldRow: Car) => {
        try {
          const response = await fetch(
            `https://car-rest-service-carshop.2.rahtiapp.fi/cars/${updatedRow.id}`,
            {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                brand: updatedRow.brand,
                model: updatedRow.model,
                color: updatedRow.color,
                fuel: updatedRow.fuel,
                modelYear: updatedRow.modelYear,
                price: updatedRow.price,
              }),
            }
          );
      
          if (!response.ok) throw new Error("Failed to update car");
      
          return updatedRow;
        } catch (error) {
          console.error("Update failed:", error);
          return oldRow; 
        }
      };

    const columns: GridColDef<Car>[] = [
        { field: 'id', headerName: 'ID', width: 150 },
        { field: 'brand', headerName: 'Brand', width: 200, editable: true },
        { field: 'model', headerName: 'Model', width: 200, editable: true },
        { field: 'color', headerName: 'Color', width: 150, editable: true },
        { field: 'fuel', headerName: 'Fuel Type', width: 150, editable: true },
        { field: 'modelYear', headerName: 'Year', width: 150, editable: true },
        { field: 'price', headerName: 'Price', width: 150, editable: true },
        {
          field: 'actions',
          type: 'actions',
          getActions: (params: GridRowParams<Car>) => [
            <GridActionsCellItem 
              icon={<DeleteIcon />} 
              onClick={() => props.handleDelete(params.row.id)} 
              label="Remove" />,            
          ]
        },
    ];

    return(
        <div style={{ height: 500, width: '95%', margin: 'auto' }}>
          <DataGrid
            rows={props.cars}
            columns={columns}
            processRowUpdate={handleRowEdit}
            onProcessRowUpdateError={(err) => console.error(err)}
            disableRowSelectionOnClick
            slots={{ toolbar: GridToolbar }}
            sx={{ backgroundColor: "white", borderRadius: 2, boxShadow: 1 }}
        />
        </div>
      )
}

export default CarTable;
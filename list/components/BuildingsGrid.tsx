import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { DataGrid, GridColDef, GridRowsProp } from '@mui/x-data-grid';
import { ruRU } from '@mui/x-data-grid/locales';
import buildings from '../table';

function BuildingsGrid() {
  const rows: GridRowsProp = buildings;

  const columns: GridColDef[] = [
    { field: 'Название', headerName: 'Название', flex: 1, minWidth: 210 },
    { field: 'Тип', flex: 0.8, minWidth: 160 },
    { field: 'Страна', flex: 0.6, minWidth: 130 },
    { field: 'Город', flex: 0.6, minWidth: 130 },
    { field: 'Год', type: 'number', width: 110 },
    { field: 'Высота', type: 'number', width: 120 },
  ];

  return (
    <Container maxWidth="lg" sx={{ height: 720, mt: 3 }}>
      <Typography variant="h5" component="h1" sx={{ mb: 2 }}>
        Список зданий и сооружений
      </Typography>
      <DataGrid
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        rows={rows}
        columns={columns}
        showToolbar
        initialState={{
          pagination: { paginationModel: { page: 0, pageSize: 10 } },
        }}
        pageSizeOptions={[5, 10, 25, 50, 100]}
        disableRowSelectionOnClick
      />
    </Container>
  );
}

export default BuildingsGrid;

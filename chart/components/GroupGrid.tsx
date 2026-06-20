import Container from '@mui/material/Container';
import { DataGrid, GridColDef, GridRowsProp } from '@mui/x-data-grid';
import { ruRU } from '@mui/x-data-grid/locales';
import { tGroup } from '../groupdata';

type GroupProps = {
  data: tGroup;
};

function GroupGrid({ data }: GroupProps) {
  const rows: GridRowsProp = data;

  const columns: GridColDef[] = [
    { field: 'Группа', headerName: 'Группа', flex: 1, minWidth: 180 },
    { field: 'Минимальная высота', type: 'number', flex: 1, minWidth: 190 },
    { field: 'Максимальная высота', type: 'number', flex: 1, minWidth: 190 },
    { field: 'Средняя высота', type: 'number', flex: 1, minWidth: 170 },
  ];

  return (
    <Container maxWidth="lg" sx={{ height: 520, mt: 3 }}>
      <DataGrid
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        rows={rows}
        columns={columns}
        showToolbar
        initialState={{
          pagination: { paginationModel: { page: 0, pageSize: 10 } },
        }}
        pageSizeOptions={[5, 10, 25, 50]}
        disableRowSelectionOnClick
      />
    </Container>
  );
}

export default GroupGrid;

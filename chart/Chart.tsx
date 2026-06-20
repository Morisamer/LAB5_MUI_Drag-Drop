import * as React from 'react';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GroupGrid from './components/GroupGrid';
import GroupChart from './components/GroupChart';
import { countries, tGroup, types, years } from './groupdata';

type TSelect = 'Страна' | 'Год' | 'Тип';

function getDataByGroup(group: TSelect): tGroup {
  switch (group) {
    case 'Год':
      return years;
    case 'Тип':
      return types;
    case 'Страна':
    default:
      return countries;
  }
}

function Chart() {
  const [group, setGroup] = React.useState<TSelect>('Страна');
  const [groupData, setGroupData] = React.useState<tGroup>(countries);

  const handleChange = (event: SelectChangeEvent) => {
    const value = event.target.value as TSelect;
    setGroup(value);
    setGroupData(getDataByGroup(value));
  };

  return (
    <div>
      <Navbar active="3" />
      <Box sx={{ width: 220, m: '24px auto' }}>
        <FormControl fullWidth>
          <InputLabel id="select-group-label">Группировать по</InputLabel>
          <Select
            labelId="select-group-label"
            id="select-group"
            value={group}
            label="Группировать по"
            onChange={handleChange}
          >
            <MenuItem value="Страна">Стране</MenuItem>
            <MenuItem value="Год">Году</MenuItem>
            <MenuItem value="Тип">Типу</MenuItem>
          </Select>
        </FormControl>
      </Box>
      <GroupChart data={groupData} />
      <GroupGrid data={groupData} />
      <Footer />
    </div>
  );
}

export default Chart;

import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { tGroup } from '../groupdata';
import SettingChart, { TSeries } from './SettingChart';

type GroupChartProps = {
  data: tGroup;
};

const chartSetting = {
  yAxis: [{ label: 'Высота (м)' }],
  height: 430,
  margin: { left: 75, right: 20, top: 20, bottom: 90 },
};

function GroupChart({ data }: GroupChartProps) {
  const [series, setSeries] = React.useState<TSeries>({
    'Максимальная высота': true,
    'Средняя высота': false,
    'Минимальная высота': false,
  });

  const [isBar, setIsBar] = React.useState(true);

  const seriesY = Object.entries(series)
    .filter((item) => item[1] === true)
    .map((item) => ({ dataKey: item[0], label: item[0] }));

  return (
    <Container maxWidth="lg">
      <SettingChart series={series} setSeries={setSeries} isBar={isBar} setIsBar={setIsBar} />

      {seriesY.length === 0 ? (
        <Alert severity="info" sx={{ my: 2 }}>
          Выберите хотя бы один показатель высоты для отображения диаграммы.
        </Alert>
      ) : (
        <Box sx={{ width: '100%', overflowX: 'auto' }}>
          <Box sx={{ minWidth: 780 }}>
            {isBar ? (
              <BarChart
                dataset={data}
                xAxis={[{ scaleType: 'band', dataKey: 'Группа' }]}
                series={seriesY}
                barLabel={seriesY.length === 1 ? 'value' : undefined}
                slotProps={{
                  legend: {
                    position: { vertical: 'bottom', horizontal: 'center' },
                  },
                }}
                {...chartSetting}
              />
            ) : (
              <LineChart
                dataset={data}
                xAxis={[{ scaleType: 'band', dataKey: 'Группа' }]}
                series={seriesY}
                slotProps={{
                  legend: {
                    position: { vertical: 'bottom', horizontal: 'center' },
                  },
                }}
                {...chartSetting}
              />
            )}
          </Box>
        </Box>
      )}
    </Container>
  );
}

export default GroupChart;

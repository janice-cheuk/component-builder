import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import { WidgetBuilder } from './components/WidgetBuilder';

function App() {
  return (
    <MantineProvider>
      <WidgetBuilder />
    </MantineProvider>
  );
}

export default App;

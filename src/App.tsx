import React from 'react';
import './App.css';

import EventManifest from './component/eventManifestComponent';
import type { Todo } from './component/todoListComponent';
import type { EventInterface } from './component/eventManifestComponent'
import dayjs, { Dayjs } from 'dayjs';
const test: EventInterface = {
    id: 1,
    name: 'test-event',
    location: 'guadalajara',
    modalOne: {
        startWindow: [dayjs('2025-10-16 9:30'), dayjs('2025-10-16 10:30')],
        endWindow: [dayjs('2025-10-16 14:30'), dayjs('2025-10-16 15:30')],
        altitude: 4000,
        runtime: 550
    }
}

const myTodos: Todo[] = [
  {id: "1", text: 'study', completed: false },
  {id: "2", text: 'model dumpster', completed: false }
];
function App() {
  return (
    <div className="App">
      <EventManifest props={test}/>
    </div>
  );
}

export default App;
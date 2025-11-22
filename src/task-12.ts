type Callback = (str: string) => void;

function sendDoneStatus(callback: Callback): void {
  callback('done');
}

sendDoneStatus(str => {
  console.log('task-12 -', str);
});

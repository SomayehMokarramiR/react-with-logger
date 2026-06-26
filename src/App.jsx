import withLogger from './HOCs/withLogger';

function MyButton(props) {
  return <button>{props.label}</button>;
}

const MyButtonWithLogger = withLogger(MyButton, "MyButton");

export default function App() {
  return <MyButtonWithLogger label="Click me" />;
}

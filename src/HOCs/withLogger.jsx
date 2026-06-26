

const withLogger = (WrappedComponent, name) => {
  function LoggerComponent(props) {
    console.log(`[${name}] rendered with props:`, props);
    return <WrappedComponent {...props} />;
  }

  LoggerComponent.displayName = `withLogger(${name})`;

  return LoggerComponent;
};

export default withLogger;

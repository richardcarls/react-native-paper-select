const React = require('react');
const { Text } = require('react-native');

function createIconMock(name) {
  return function Icon(props) {
    return React.createElement(Text, props, name);
  };
}

module.exports = new Proxy(
  {},
  {
    get: (_target, iconSetName) => createIconMock(iconSetName),
  }
);

const React = require('react');
const { Text } = require('react-native');

const createIconMock = (displayName) => {
  const Icon = (props) => React.createElement(Text, props);
  Icon.displayName = displayName;
  return Icon;
};

module.exports = {
  AntDesign: createIconMock('AntDesign'),
  Entypo: createIconMock('Entypo'),
  EvilIcons: createIconMock('EvilIcons'),
  Feather: createIconMock('Feather'),
  FontAwesome: createIconMock('FontAwesome'),
  FontAwesome5: createIconMock('FontAwesome5'),
  Fontisto: createIconMock('Fontisto'),
  Foundation: createIconMock('Foundation'),
  Ionicons: createIconMock('Ionicons'),
  MaterialCommunityIcons: createIconMock('MaterialCommunityIcons'),
  MaterialIcons: createIconMock('MaterialIcons'),
  Octicons: createIconMock('Octicons'),
  SimpleLineIcons: createIconMock('SimpleLineIcons'),
  Zocial: createIconMock('Zocial'),
};

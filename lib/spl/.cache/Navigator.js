sl.addType(
  true,
  "Navigator",
  "Navigator",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Navigator",
);

sl.addMethodToExistingType(
  "Navigator",
  "Navigator",
  "deviceMemory",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.deviceMemory;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.deviceMemory;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Navigator",
  "Navigator",
  "geolocation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.geolocation;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.geolocation;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Navigator",
  "Navigator",
  "getBattery",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.getBattery();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.getBattery();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Navigator",
  "Navigator",
  "gpu",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.gpu;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.gpu;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Navigator",
  "Navigator",
  "hardwareConcurrency",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hardwareConcurrency;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.hardwareConcurrency;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Navigator",
  "Navigator",
  "language",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.language;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.language;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Navigator",
  "Navigator",
  "maxTouchPoints",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.maxTouchPoints;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.maxTouchPoints;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Navigator",
  "Navigator",
  "requestMidiAccess",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.requestMIDIAccess();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.requestMIDIAccess();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Navigator",
  "Navigator",
  "requestMidiAccess",
  ["self", "midiOptions"],
  sl.annotateFunction(function (_self, _midiOptions) {
    /* Primitive */
    return _self.requestMIDIAccess(_midiOptions);
  }, ["self", "midiOptions"]),
  "{ :self :midiOptions |\n\t\t<primitive:\n\t\treturn _self.requestMIDIAccess(_midiOptions);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Navigator",
  "Navigator",
  "sendBeacon",
  ["self", "data"],
  sl.annotateFunction(function (_self, _data) {
    /* Primitive */
    return _self.sendBeacon(_self, _data);
  }, ["self", "data"]),
  "{ :self :data |\n\t\t<primitive:\n\t\treturn _self.sendBeacon(_self, _data);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Navigator",
  "Navigator",
  "storage",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.storage;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.storage;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Navigator",
  "Navigator",
  "userAgent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.userAgent;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.userAgent;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "Navigator",
  "navigator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.window.navigator;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.window.navigator;\n\t\t>\n\t}",
);

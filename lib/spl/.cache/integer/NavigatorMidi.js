_declareTrait_2("@MidiMap", "NavigatorMidi");
_declareMethodList_3(["@MidiMap"], "NavigatorMidi", [[
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuZm9yRWFjaCgKCQkJZnVuY3Rpb24oaXRlbSkgewoJCQkJcmV0dXJuIF9hRnVuY3Rpb25fMShpdGVtKTsKCQkJfQoJCSk7CgkJPgoJCW5pbAoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    _self.forEach(
      function (item) {
        return _aFunction_1(item);
      },
    );
    /* Statements */
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["ports"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIEFycmF5LmZyb20oX3NlbGYudmFsdWVzKCkpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Array.from(_self.values());
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydzaXplJywgJ3BvcnRzJ10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["size", "ports"];
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNpemU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.size;
  }, ["self"]),
]]);
_declareTrait_2("@MidiPort", "NavigatorMidi");
_declareMethodList_3(["@MidiPort"], "NavigatorMidi", [[
  ["connection"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbm5lY3Rpb247PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.connection;
  }, ["self"]),
], [
  ["encodeRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQl0eXBlOiBzZWxmLnR5cGUsCgkJCWlkOiBzZWxmLmlkLAoJCQltYW51ZmFjdHVyZXI6IHNlbGYubWFudWZhY3R1cmVyLAoJCQluYW1lOiBzZWxmLm5hbWUsCgkJCXZlcnNpb246IHNlbGYudmVyc2lvbiwKCQkJc3RhdGU6IHNlbGYuc3RhdGUsCgkJCWNvbm5lY3Rpb246IHNlbGYuY29ubmVjdGlvbgoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([
      ["type", _type_1(_self)],
      ["id", _id_1(_self)],
      ["manufacturer", _manufacturer_1(_self)],
      ["name", _name_1(_self)],
      ["version", _version_1(_self)],
      ["state", _state_1(_self)],
      ["connection", _connection_1(_self)],
    ]);
  }, ["self"]),
], [
  ["id"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlkOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.id;
  }, ["self"]),
], [
  ["manufacturer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm1hbnVmYWN0dXJlcjs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.manufacturer;
  }, ["self"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5hbWU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbmNvZGVSZWNvcmQuZW5jb2RlSnNvbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _encodeJson_1(_encodeRecord_1(_self));
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyd0eXBlJywgJ2lkJywgJ21hbnVmYWN0dXJlcicsICduYW1lJywgJ3ZlcnNpb24nLCAnc3RhdGUnLCAnY29ubmVjdGlvbiddCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      "type",
      "id",
      "manufacturer",
      "name",
      "version",
      "state",
      "connection",
    ];
  }, ["self"]),
], [
  ["state"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnN0YXRlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.state;
  }, ["self"]),
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnR5cGU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.type;
  }, ["self"]),
], [
  ["version"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnZlcnNpb247PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.version;
  }, ["self"]),
]]);
_declareType_6(
  "MIDIAccess",
  true,
  "NavigatorMidi",
  ["@Object", "@EventTarget"],
  [],
  null,
);
_declareMethodList_3(["MIDIAccess"], "NavigatorMidi", [[
  ["inputs"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlucHV0czs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.inputs;
  }, ["self"]),
], [
  ["onstatechange"],
  ["self", "aFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYub25zdGF0ZWNoYW5nZSA9IF9hRnVuY3Rpb247PgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction) {
    /* Primitive */
    return _self.onstatechange = _aFunction;
  }, ["self", "aFunction"]),
], [
  ["outputs"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm91dHB1dHM7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.outputs;
  }, ["self"]),
], [
  ["portByName"],
  ["self", "type", "manufacturer", "name"],
  "eyA6c2VsZiA6dHlwZSA6bWFudWZhY3R1cmVyIDpuYW1lIHwKCQlzZWxmLnBvcnRzKHR5cGUpLmRldGVjdCB7IDpwb3J0IHwKCQkJcG9ydC5tYW51ZmFjdHVyZXIgPSBtYW51ZmFjdHVyZXIgJiB7CgkJCQlwb3J0Lm5hbWUgPSBuYW1lCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _type, _manufacturer, _name) {
    /* Statements */
    return _detect_2(
      _ports_2(_self, _type),
      sl.annotateFunction(function (_port) {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_manufacturer_1(_port), _manufacturer),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_name_1(_port), _name);
          }, []),
        );
      }, ["port"]),
    );
  }, ["self", "type", "manufacturer", "name"]),
], [
  ["ports"],
  ["self", "type"],
  "eyA6c2VsZiA6dHlwZSB8CgkJKHR5cGUgPSAnaW5wdXQnKS5pZiB7CgkJCXNlbGYuaW5wdXRzLnBvcnRzCgkJfSB7CgkJCXNlbGYub3V0cHV0cy5wb3J0cwoJCX0KCX0=",
  sl.annotateFunction(function (_self, _type) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_type, "input"),
      sl.annotateFunction(function () {
        /* Statements */
        return _ports_1(_inputs_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ports_1(_outputs_1(_self));
      }, []),
    );
  }, ["self", "type"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydpbnB1dHMnLCAnb3V0cHV0cycsICdzeXNleEVuYWJsZWQnXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["inputs", "outputs", "sysexEnabled"];
  }, ["self"]),
], [
  ["sysexEnabled"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnN5c2V4RW5hYmxlZDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.sysexEnabled;
  }, ["self"]),
]]);
_declareType_6(
  "MIDIConnectionEvent",
  true,
  "NavigatorMidi",
  ["@Object", "@Event"],
  [],
  null,
);
_declareMethodList_3(["MIDIConnectionEvent"], "NavigatorMidi", [[
  ["port"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnBvcnQ7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.port;
  }, ["self"]),
]]);
_declareType_6(
  "MIDIInput",
  true,
  "NavigatorMidi",
  ["@Object", "@EventTarget", "@MidiPort"],
  [],
  null,
);
_declareMethodList_3(["MIDIInput"], "NavigatorMidi", [[
  ["onMidiMessage"],
  ["self", "aFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYub25taWRpbWVzc2FnZSA9IF9hRnVuY3Rpb247PgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction) {
    /* Primitive */
    return _self.onmidimessage = _aFunction;
  }, ["self", "aFunction"]),
]]);
_declareType_6(
  "MIDIInputMap",
  true,
  "NavigatorMidi",
  ["@Object", "@MidiMap"],
  [],
  null,
);
_declareMethodList_3(["MIDIInputMap"], "NavigatorMidi", []);
_declareType_6(
  "MIDIMessageEvent",
  true,
  "NavigatorMidi",
  ["@Object", "@Event"],
  [],
  null,
);
_declareMethodList_3(["MIDIMessageEvent"], "NavigatorMidi", [[
  ["data"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmRhdGE7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.data;
  }, ["self"]),
]]);
_declareType_6(
  "MIDIOutputMap",
  true,
  "NavigatorMidi",
  ["@Object", "@MidiMap"],
  [],
  null,
);
_declareMethodList_3(["MIDIOutputMap"], "NavigatorMidi", []);
_declareType_6(
  "MIDIOutput",
  true,
  "NavigatorMidi",
  ["@Object", "@EventTarget", "@MidiPort"],
  [],
  null,
);
_declareMethodList_3(["MIDIOutput"], "NavigatorMidi", []);

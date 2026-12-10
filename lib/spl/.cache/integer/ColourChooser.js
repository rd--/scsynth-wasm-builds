/*  Requires: RgbColour SmallKansas  */

_declareType_6("ColourChooser", false, "ColourChooser", ["@Object", "@View"], [
  "colourChooserPane",
  "colourInput",
], null);
_declareMethodList_3(["ColourChooser"], "ColourChooser", [[
  ["hexTriplet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xvdXJJbnB1dC5nZXRBdHRyaWJ1dGUoJ3ZhbHVlJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _getAttribute_2(_colourInput_1(_self), "value");
  }, ["self"]),
], [
  ["initializeInPlace"],
  ["self", "initialColour", "onSelect/1"],
  "eyA6c2VsZiA6aW5pdGlhbENvbG91ciA6b25TZWxlY3QvMSB8CgkJc2VsZi5jb2xvdXJDaG9vc2VyUGFuZSA6PSAnZGl2Jy5jcmVhdGVFbGVtZW50KAoJCQkoCgkJCQljbGFzczogJ2NvbG91ckNob29zZXInCgkJCSkKCQkpOwoJCXNlbGYuY29sb3VySW5wdXQgOj0gJ2lucHV0Jy5jcmVhdGVFbGVtZW50KAoJCQkoCgkJCQljbGFzczogJ2NvbG91cklucHV0JywKCQkJCXR5cGU6ICdjb2xvcicsCgkJCQl2YWx1ZTogaW5pdGlhbENvbG91ci5oZXhUcmlwbGV0CgkJCSkKCQkpOwoJCXNlbGYuY29sb3VyQ2hvb3NlclBhbmUuYXBwZW5kQ2hpbGQoc2VsZi5jb2xvdXJJbnB1dCk7CgkJc2VsZi5jb2xvdXJJbnB1dC5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcpIHsgOmV2ZW50IHwKCQkJb25TZWxlY3QoZXZlbnQudGFyZ2V0LnZhbHVlLnBhcnNlSGV4Q29sb3VyKQoJCX07CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _initialColour, _onSelect_1) {
    sl.splArityCheck(
      _onSelect_1,
      1,
      "Function definition: _self, _initialColour, _onSelect_1",
    ); /* Statements */
    _colourChooserPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "colourChooser"]])),
    );
    _colourInputMutateInPlace_2(
      _self,
      _createElement_2(
        "input",
        _Record_1([["class", "colourInput"], ["type", "color"], [
          "value",
          _hexTriplet_1(_initialColour),
        ]]),
      ),
    );
    _appendChild_2(_colourChooserPane_1(_self), _colourInput_1(_self));
    _addEventListener_3(
      _colourInput_1(_self),
      "input",
      sl.annotateFunction(function (_event) {
        /* Statements */
        return _onSelect_1(_parseHexColour_1(_value_1(_target_1(_event))));
      }, ["event"]),
    );
    return _self;
  }, ["self", "initialColour", "onSelect/1"]),
], [
  ["outerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xvdXJDaG9vc2VyUGFuZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _colourChooserPane_1(_self);
  }, ["self"]),
], [
  ["title"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0NvbG91ciBDaG9vc2VyJwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return "Colour Chooser";
  }, ["self"]),
]]);
_declareMethodList_3(["RgbColour"], "ColourChooser", [[
  ["ColourChooser"],
  ["self", "onSelect/1"],
  "eyA6c2VsZiA6b25TZWxlY3QvMSB8CgkJbmV3Q29sb3VyQ2hvb3NlcigpLmluaXRpYWxpemUhKHNlbGYsIG9uU2VsZWN0LzEpCgl9",
  sl.annotateFunction(function (_self, _onSelect_1) {
    sl.splArityCheck(
      _onSelect_1,
      1,
      "Function definition: _self, _onSelect_1",
    ); /* Statements */
    return _initializeInPlace_3(_newColourChooser_0(), _self, _onSelect_1);
  }, ["self", "onSelect/1"]),
]]);
_declareMethodList_3(["Function"], "ColourChooser", [[
  ["ColourChooser"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmdiQ29sb3VyKFswLjUsIDAuNSwgMC41XSwgMC41KS5Db2xvdXJDaG9vc2VyKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ColourChooser_2(_RgbColour_2([0.5, 0.5, 0.5], 0.5), _self);
  }, ["self"]),
]]);
_declareMethodList_3(["SmallKansas"], "ColourChooser", [[
  ["colourChooserOn"],
  ["self", "subject", "event"],
  "eyA6c2VsZiA6c3ViamVjdCA6ZXZlbnQgfAoJCXNlbGYuYWRkRnJhbWUoCgkJCUNvbG91ckNob29zZXIoCgkJCQl7IDphQ29sb3VyIHwKCQkJCQlzdWJqZWN0LmNvbG91ciA6PSBhQ29sb3VyCgkJCQl9CgkJCSksCgkJCWV2ZW50CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _subject, _event) {
    /* Statements */
    return _addFrame_3(
      _self,
      _ColourChooser_1(sl.annotateFunction(function (_aColour) {
        /* Statements */
        return _colourMutateInPlace_2(_subject, _aColour);
      }, ["aColour"])),
      _event,
    );
  }, ["self", "subject", "event"]),
]]);
_declareType_6(
  "BackgroundColourChooser",
  false,
  "ColourChooser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["BackgroundColourChooser"], "ColourChooser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5jb2xvdXJDaG9vc2VyT24oc21hbGxLYW5zYXMsIGV2ZW50KQoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _colourChooserOn_3(_smallKansas, _smallKansas, _event);
  }, ["self", "smallKansas", "event"]),
]]);

_declareTrait_2("@Geometry", "Geometry");
_declareMethodList_3(["@Geometry"], "Geometry", [[
  ["LineDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJTGluZURyYXdpbmcoW3NlbGZdKQoJfQ==",
  function (_self) {
    return _LineDrawing_1([_self]);
  },
], [
  ["PerspectiveDrawing"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJUGVyc3BlY3RpdmVEcmF3aW5nKAoJCQlbc2VsZl0sCgkJCSgKCQkJCXByb2plY3Rpb246IHByb2plY3Rpb24sCgkJCQloZWlnaHQ6IDEwMAoJCQkpCgkJKQoJfQ==",
  function (_self, _projection) {
    return _PerspectiveDrawing_2(
      [_self],
      _Record_1([["projection", _projection], ["height", 100n]]),
    );
  },
], [
  ["PerspectiveDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGVyc3BlY3RpdmVEcmF3aW5nKFtzZWxmXSkKCX0=",
  function (_self) {
    return _PerspectiveDrawing_1([_self]);
  },
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ2JvdW5kaW5nQm94JykKCX0=",
  function (_self) {
    return _typeResponsibility_2(_self, "boundingBox");
  },
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGQgPSBzZWxmLmVtYmVkZGluZ0RpbWVuc2lvbjsKCQkoZCA9IDIpLmlmIHsKCQkJc2VsZi5MaW5lRHJhd2luZy5kcmF3aW5nCgkJfSB7CgkJCXNlbGYuUGVyc3BlY3RpdmVEcmF3aW5nLmRyYXdpbmcKCQl9Cgl9",
  function (_self) {
    let _d = _embeddingDimension_1(_self);
    return _if_3(_equalsSign_2(_d, 2n), function () {
      return _drawing_1(_LineDrawing_1(_self));
    }, function () {
      return _drawing_1(_PerspectiveDrawing_1(_self));
    });
  },
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ2VtYmVkZGluZ0RpbWVuc2lvbicpCgl9",
  function (_self) {
    return _typeResponsibility_2(_self, "embeddingDimension");
  },
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ3N2Z0ZyYWdtZW50JykKCX0=",
  function (_self, _options) {
    return _typeResponsibility_2(_self, "svgFragment");
  },
], [
  ["svgFragmentText"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IGZyYWdtZW50ID0gc2VsZi5zdmdGcmFnbWVudChvcHRpb25zKTsKCQlmcmFnbWVudC5pc1N0cmluZy5pZiB7CgkJCWZyYWdtZW50CgkJfSB7CgkJCWZyYWdtZW50LmZsYXR0ZW4uc3RyaW5nSW50ZXJjYWxhdGUoJ1xuJykKCQl9Cgl9",
  function (_self, _options) {
    let _fragment = _svgFragment_2(_self, _options);
    return _if_3(_isString_1(_fragment), function () {
      return _fragment;
    }, function () {
      return _stringIntercalate_2(_flatten_1(_fragment), "\n");
    });
  },
]]);

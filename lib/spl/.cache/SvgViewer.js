_declareType_6("SvgViewer", false, "SvgViewer", ["@Object", "@View"], [
  "svgPane",
  "title",
  "svg",
], null);
_declareMethodList_3(["SvgViewer"], "SvgViewer", [[
  ["createElements"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdmdQYW5lIDo9ICdkaXYnLmNyZWF0ZUVsZW1lbnQoCgkJCSgKCQkJCWNsYXNzOiAnc3ZnUGFuZScKCQkJKQoJCSk7CgkJc2VsZi5zdmdQYW5lLmFwcGVuZENoaWxkKHNlbGYuc3ZnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _svgPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "svgPane"]])),
    );
    return _appendChild_2(_svgPane_1(_self), _svg_1(_self));
  }, ["self"]),
], [
  ["initializeInPlace"],
  ["self", "title", "svg"],
  "eyA6c2VsZiA6dGl0bGUgOnN2ZyB8CgkJc2VsZi50aXRsZSA6PSB0aXRsZTsKCQlzZWxmLnN2ZyA6PSBzdmc7CgkJc2VsZi5jcmVhdGVFbGVtZW50czsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _title, _svg) {
    /* Statements */
    _titleMutateInPlace_2(_self, _title);
    _svgMutateInPlace_2(_self, _svg);
    _createElements_1(_self);
    return _self;
  }, ["self", "title", "svg"]),
], [
  ["outerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdmdQYW5lCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _svgPane_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "SvgViewer", [[
  ["SvgViewer"],
  ["self", "svg"],
  "eyA6c2VsZiA6c3ZnIHwKCQluZXdTdmdWaWV3ZXIoKS5pbml0aWFsaXplIShzZWxmLCBzdmcpCgl9",
  sl.annotateFunction(function (_self, _svg) {
    /* Statements */
    return _initializeInPlace_3(_newSvgViewer_0(), _self, _svg);
  }, ["self", "svg"]),
]]);
_declareMethodList_3(["SmallKansas"], "SvgViewer", [[
  ["SvgViewer"],
  ["self", "title", "svg", "where"],
  "eyA6c2VsZiA6dGl0bGUgOnN2ZyA6d2hlcmUgfAoJCXNlbGYuYWRkRnJhbWUoCgkJCVN2Z1ZpZXdlcih0aXRsZSwgc3ZnKSwKCQkJd2hlcmUuaWZOaWwoc2VsZi53aGVyZSkKCQkpCgl9",
  sl.annotateFunction(function (_self, _title, _svg, _where) {
    /* Statements */
    return _addFrame_3(
      _self,
      _SvgViewer_2(_title, _svg),
      _ifNil_2(_where, _where_1(_self)),
    );
  }, ["self", "title", "svg", "where"]),
]]);

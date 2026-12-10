/*  Requires: SmallKansas SmallProgram Window  */

_declareType_6(
  "Notebook",
  false,
  "Notebook",
  ["@Object", "@View", "@SmallKansan"],
  ["smallKansas", "notebookPane", "cells"],
  null,
);
_declareMethodList_3(["Notebook"], "Notebook", [[
  ["addCell"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGNlbGwgPSAnZGV0YWlscycuY3JlYXRlRWxlbWVudCgKCQkJKAoJCQkJY2xhc3M6ICdub3RlYm9va0NlbGwnLAoJCQkJb3BlbjogJ3RydWUnCgkJCSkKCQkpOwoJCWxldCBzdW1tYXJ5ID0gJ3N1bW1hcnknLmNyZWF0ZUVsZW1lbnQoCgkJCSgKCQkJCWNsYXNzOiAnbm90ZWJvb2tTdW1tYXJ5JwoJCQkpCgkJKTsKCQlsZXQgY2VsbE51bWJlciA9IHNlbGYuY291bnQgKyAxOwoJCWxldCBwcm9ncmFtID0gc2VsZi5zbWFsbEthbnNhcy5TbWFsbFByb2dyYW0oJycsICcnLCAnJyk7CgkJc3VtbWFyeS50ZXh0Q29udGVudCA6PSBjZWxsTnVtYmVyLnByaW50U3RyaW5nOwoJCXByb2dyYW0uYWRkRXZlbnRMaXN0ZW5lcignZXZhbHVhdGUnKSB7IDpldmVudCB8CgkJCXByb2dyYW0ucmVhZE9ubHkgOj0gdHJ1ZTsKCQkJKGNlbGxOdW1iZXIgPSBzZWxmLmNvdW50KS5pZlRydWUgewoJCQkJc2VsZi5hZGRDZWxsCgkJCX0KCQl9OwoJCWNlbGwuYXBwZW5kQ2hpbGQoc3VtbWFyeSk7CgkJY2VsbC5hcHBlbmRDaGlsZChwcm9ncmFtLm91dGVyRWxlbWVudCk7CgkJc2VsZi5jZWxscy5hZGRMYXN0IShjZWxsKTsKCQlzZWxmLm5vdGVib29rUGFuZS5hcHBlbmRDaGlsZChjZWxsKTsKCQlwcm9ncmFtLmZvY3VzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _cell = _createElement_2(
      "details",
      _Record_1([["class", "notebookCell"], ["open", "true"]]),
    );
    let _summary = _createElement_2(
      "summary",
      _Record_1([["class", "notebookSummary"]]),
    );
    let _cellNumber = _plusSign_2(_count_1(_self), 1n);
    let _program = _SmallProgram_4(_smallKansas_1(_self), "", "", "");
    _textContentMutateInPlace_2(_summary, _printString_1(_cellNumber));
    _addEventListener_3(
      _program,
      "evaluate",
      sl.annotateFunction(function (_event) {
        /* Statements */
        _readOnlyMutateInPlace_2(_program, true);
        return _ifTrue_2(
          _equalsSign_2(_cellNumber, _count_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _addCell_1(_self);
          }, []),
        );
      }, ["event"]),
    );
    _appendChild_2(_cell, _summary);
    _appendChild_2(_cell, _outerElement_1(_program));
    _addLastInPlace_2(_cells_1(_self), _cell);
    _appendChild_2(_notebookPane_1(_self), _cell);
    return _focus_1(_program);
  }, ["self"]),
], [
  ["count"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZWxscy5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_cells_1(_self));
  }, ["self"]),
], [
  ["initializeInPlace"],
  ["self", "smallKansas"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgfAoJCXNlbGYuc21hbGxLYW5zYXMgOj0gc21hbGxLYW5zYXM7CgkJc2VsZi5jZWxscyA6PSBbXTsKCQlzZWxmLm5vdGVib29rUGFuZSA6PSAnZGl2Jy5jcmVhdGVFbGVtZW50KAoJCQkoCgkJCQljbGFzczogJ25vdGVib29rUGFuZScKCQkJKQoJCSk7CgkJc2VsZi5hZGRDZWxsOwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self, _smallKansas) {
    /* Statements */
    _smallKansasMutateInPlace_2(_self, _smallKansas);
    _cellsMutateInPlace_2(_self, []);
    _notebookPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "notebookPane"]])),
    );
    _addCell_1(_self);
    return _self;
  }, ["self", "smallKansas"]),
], [
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5hZGRGcmFtZSgKCQkJc21hbGxLYW5zYXMuTm90ZWJvb2ssCgkJCWV2ZW50CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _addFrame_3(_smallKansas, _Notebook_1(_smallKansas), _event);
  }, ["self", "smallKansas", "event"]),
], [
  ["outerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub3RlYm9va1BhbmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _notebookPane_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["SmallKansas"], "Notebook", [[
  ["Notebook"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmV3Tm90ZWJvb2soKS5pbml0aWFsaXplIShzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeInPlace_2(_newNotebook_0(), _self);
  }, ["self"]),
]]);

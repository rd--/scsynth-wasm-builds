_declareType_6("TableViewer", false, "TableViewer", ["@Object", "@View"], [
  "title",
  "tablePane",
], null);
_declareMethodList_3(["TableViewer"], "TableViewer", [[
  ["createElements"],
  ["self", "tableData"],
  "eyA6c2VsZiA6dGFibGVEYXRhIHwKCQlzZWxmLnRhYmxlUGFuZSA6PSAnZGl2Jy5jcmVhdGVFbGVtZW50KAoJCQkoCgkJCQljbGFzczogJ3RhYmxlUGFuZScKCQkJKQoJCSk7CgkJc2VsZi50YWJsZVBhbmUuYXBwZW5kQ2hpbGQoCgkJCXN5c3RlbS53aW5kb3cuZG9jdW1lbnQucGFyc2VIdG1sKHRhYmxlRGF0YS5odG1sU3RyaW5nKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _tableData) {
    /* Statements */
    _tablePaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "tablePane"]])),
    );
    return _appendChild_2(
      _tablePane_1(_self),
      _parseHtml_2(_document_1(_window_1(_system)), _htmlString_1(_tableData)),
    );
  }, ["self", "tableData"]),
], [
  ["initializeInPlace"],
  ["self", "title", "tableData"],
  "eyA6c2VsZiA6dGl0bGUgOnRhYmxlRGF0YSB8CgkJc2VsZi50aXRsZSA6PSB0aXRsZTsKCQlzZWxmLmNyZWF0ZUVsZW1lbnRzKFRhYmxlKHRhYmxlRGF0YSkpOwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self, _title, _tableData) {
    /* Statements */
    _titleMutateInPlace_2(_self, _title);
    _createElements_2(_self, _Table_1(_tableData));
    return _self;
  }, ["self", "title", "tableData"]),
], [
  ["outerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50YWJsZVBhbmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tablePane_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "TableViewer", [[
  ["TableViewer"],
  ["self", "tableData"],
  "eyA6c2VsZiA6dGFibGVEYXRhIHwKCQluZXdUYWJsZVZpZXdlcigpLmluaXRpYWxpemUhKHNlbGYsIHRhYmxlRGF0YSkKCX0=",
  sl.annotateFunction(function (_self, _tableData) {
    /* Statements */
    return _initializeInPlace_3(_newTableViewer_0(), _self, _tableData);
  }, ["self", "tableData"]),
]]);
_declareMethodList_3(["SmallKansas"], "TableViewer", [[
  ["TableViewer"],
  ["self", "title", "tableData"],
  "eyA6c2VsZiA6dGl0bGUgOnRhYmxlRGF0YSB8CgkJc2VsZi5hZGRGcmFtZShUYWJsZVZpZXdlcih0aXRsZSwgdGFibGVEYXRhKSwgbmlsKQoJfQ==",
  sl.annotateFunction(function (_self, _title, _tableData) {
    /* Statements */
    return _addFrame_3(_self, _TableViewer_2(_title, _tableData), null);
  }, ["self", "title", "tableData"]),
]]);

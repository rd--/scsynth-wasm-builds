_declareType_6("Html", false, "Html", ["@Object", "@Store", "@Equal"], [
  "htmlString",
], "String");
_declareMethodList_3(["Html"], "Html", [[
  ["HtmlElement"],
  ["self", "document"],
  "eyA6c2VsZiA6ZG9jdW1lbnQgfAoJCWRvY3VtZW50LnBhcnNlSHRtbCgKCQkJc2VsZi5odG1sU3RyaW5nCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _document) {
    /* Statements */
    return _parseHtml_2(_document, _htmlString_1(_self));
  }, ["self", "document"]),
], [
  ["isDocument"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5odG1sU3RyaW5nLmJlZ2luc1dpdGgoJzwhRE9DVFlQRSBodG1sPicpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _beginsWith_2(_htmlString_1(_self), "<!DOCTYPE html>");
  }, ["self"]),
], [
  ["isFragment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0RvY3VtZW50Lm5vdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _not_1(_isDocument_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Html", [[
  ["Html"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkSHRtbChzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedHtml_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Html", [[
  ["integerPartitionsTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBlcmlvZCA9IHNlbGYuYW55T25lLnN1bTsKCQlsZXQgY2VsbCA9IHsgOmMgfAoJCQljLmlzSW50ZWdlclZhbHVlZE51bWJlci5pZkZhbHNlIHsKCQkJCXNlbGYuZXJyb3IoJ2ludGVnZXJQYXJ0aXRpb25zVGFibGU6IG5vdCBpbnRlZ2VyJykKCQkJfTsKCQkJKGMgPSAxKS5pZiB7CgkJCQknPHRkPjE8L3RkPicKCQkJfSB7CgkJCQknPHRkIGNvbHNwYW49IiUiPiU8L3RkPicuZm9ybWF0KFtjLCBjXSkKCQkJfQoJCX07CgkJbGV0IHJvdyA9IHsgOnIgfAoJCQkoci5zdW0gPSBwZXJpb2QpLmlmRmFsc2UgewoJCQkJc2VsZi5lcnJvcignaW50ZWdlclBhcnRpdGlvbnNUYWJsZTogcm93IGRvZXMgbm90IHN1bSB0byBwZXJpb2QnKQoJCQl9OwoJCQknPHRyPiU8L3RyPicuZm9ybWF0KFsKCQkJCXIuY29sbGVjdChjZWxsLzEpLnN0cmluZ0NhdGVuYXRlCgkJCV0pCgkJfTsKCQlIdG1sKAoJCQknPHRhYmxlIHN0eWxlPSIlIj5cbjx0Ym9keT5cbiVcbjwvdGJvZHk+XG48L3RhYmxlPicuZm9ybWF0KFsKCQkJCSd3aWR0aDogMTAwJTsgYm9yZGVyOiBzb2xpZCAxcHggYmxhY2snLAoJCQkJc2VsZi5jb2xsZWN0KHJvdy8xKS51bmxpbmVzCgkJCV0pCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _period = _sum_1(_anyOne_1(_self));
    let _cell_1 = sl.annotateFunction(function (_c) {
      /* Statements */
      _ifFalse_2(
        _isIntegerValuedNumber_1(_c),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_self, "integerPartitionsTable: not integer");
        }, []),
      );
      return _if_3(
        _equalsSign_2(_c, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return "<td>1</td>";
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _format_2('<td colspan="%">%</td>', [_c, _c]);
        }, []),
      );
    }, ["c"]);
    sl.splArityCheck(_cell_1, 1, "Initializer: _cell_1");
    let _row_1 = sl.annotateFunction(function (_r) {
      /* Statements */
      _ifFalse_2(
        _equalsSign_2(_sum_1(_r), _period),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(
            _self,
            "integerPartitionsTable: row does not sum to period",
          );
        }, []),
      );
      return _format_2("<tr>%</tr>", [
        _stringCatenate_1(_collect_2(_r, _cell_1)),
      ]);
    }, ["r"]);
    sl.splArityCheck(_row_1, 1, "Initializer: _row_1");
    return _Html_1(
      _format_2('<table style="%">\n<tbody>\n%\n</tbody>\n</table>', [
        "width: 100%; border: solid 1px black",
        _unlines_1(_collect_2(_self, _row_1)),
      ]),
    );
  }, ["self"]),
]]);

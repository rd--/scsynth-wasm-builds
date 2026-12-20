_declareType_6("Table", false, "Table", ["@Object", "@Store", "@Equal"], [
  "cellMatrix",
  "columnLabels",
  "columnTypes",
], "List");
_declareMethodList_3(["Table"], "Table", [[
  ["atPath"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IFtpLCBqXSA9IG9wZXJhbmQ7CgkJbGV0IHJvdyA9IHNlbGYuY2VsbE1hdHJpeFtpXTsKCQlyb3dbc2VsZi5jb2x1bW5JbmRleChqKV0KCX0=",
  function (_self, _operand) {
    let __SplVar1 = _assertIsOfSize_2(_operand, 2n);
    let _i = _at_2(__SplVar1, 1n);
    let _j = _at_2(__SplVar1, 2n);
    let _row = _at_2(_cellMatrix_1(_self), _i);
    return _at_2(_row, _columnIndex_2(_self, _j));
  },
], [
  ["columnIndex"],
  ["self", "j"],
  "eyA6c2VsZiA6aiB8CgkJai5pc1N0cmluZy5pZiB7CgkJCWxldCBpID0gc2VsZi5jb2x1bW5MYWJlbHMuaW5kZXhPZihqKTsKCQkJKGkgPSAwKS5pZiB7CgkJCQlzZWxmLmVycm9yKCdjb2x1bW5JbmRleDogaW52YWxpZCBjb2x1bW4gbGFiZWwnKQoJCQl9IHsKCQkJCWkKCQkJfQoJCX0gewoJCQlqLmlzSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCQlqCgkJCX0gewoJCQkJc2VsZi5lcnJvcignY29sdW1uSW5kZXg6IGludmFsaWQgY29sdW1uIGluZGV4JykKCQkJfQoJCX0KCX0=",
  function (_self, _j) {
    return _if_3(_isString_1(_j), function () {
      let _i = _indexOf_2(_columnLabels_1(_self), _j);
      return _if_3(_equalsSign_2(_i, 0n), function () {
        return _error_2(_self, "columnIndex: invalid column label");
      }, function () {
        return _i;
      });
    }, function () {
      return _if_3(_isIntegerValuedNumber_1(_j), function () {
        return _j;
      }, function () {
        return _error_2(_self, "columnIndex: invalid column index");
      });
    });
  },
], [
  ["columnIndices"],
  ["self", "j"],
  "eyA6c2VsZiA6aiB8CgkJai5jb2xsZWN0IHsgOmVhY2ggfAoJCQlzZWxmLmNvbHVtbkluZGV4KGVhY2gpCgkJfQoJfQ==",
  function (_self, _j) {
    return _collect_2(_j, function (_each) {
      return _columnIndex_2(_self, _each);
    });
  },
], [
  ["columns"],
  ["self", "j"],
  "eyA6c2VsZiA6aiB8CgkJbGV0IGkgPSBzZWxmLmNvbHVtbkluZGljZXMoaik7CgkJVGFibGUoCgkJCXNlbGYuY2VsbE1hdHJpeC5jb2x1bW5zKGkpLAoJCQlzZWxmLmNvbHVtbkxhYmVscy5hdEFsbChpKSwKCQkJc2VsZi5jb2x1bW5UeXBlcy5hdEFsbChpKQoJCSkKCX0=",
  function (_self, _j) {
    let _i = _columnIndices_2(_self, _j);
    return _Table_3(
      _columns_2(_cellMatrix_1(_self), _i),
      _atAll_2(_columnLabels_1(_self), _i),
      _atAll_2(_columnTypes_1(_self), _i),
    );
  },
], [
  ["htmlString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGggPSAnPHRyPjx0aD48L3RoPiU8L3RyPicuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLmNvbHVtbkxhYmVscy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCSc8dGggc2NvcGU9ImNvbCI+JTwvdGg+Jy5mb3JtYXQoW2VhY2hdKQoJCQkJfS5zdHJpbmdDYXRlbmF0ZQoJCQldCgkJKTsKCQlsZXQgciA9IHNlbGYuY2VsbE1hdHJpeC53aXRoSW5kZXhDb2xsZWN0IHsgOmEgOmkgfAoJCQknPHRyPjx0aCBzY29wZT0icm93Ij4lPC90aD4lPHRyPicuZm9ybWF0KAoJCQkJWwoJCQkJCWkucHJpbnRTdHJpbmcsCgkJCQkJYS5jb2xsZWN0IHsgOmIgfAoJCQkJCQknPHRkPiU8L3RkPicuZm9ybWF0KFtiXSkKCQkJCQl9LnN0cmluZ0NhdGVuYXRlCgkJCQldCgkJCSkKCQl9OwoJCSc8dGFibGUgY2xhc3M9IlRhYmxlRGF0YSI+XG4lXG4lXG48L3RhYmxlPicuZm9ybWF0KFtoLCByLnVubGluZXNdKQoJfQ==",
  function (_self) {
    let _h = _format_2("<tr><th></th>%</tr>", [
      _stringCatenate_1(_collect_2(_columnLabels_1(_self), function (_each) {
        return _format_2('<th scope="col">%</th>', [_each]);
      })),
    ]);
    let _r = _withIndexCollect_2(_cellMatrix_1(_self), function (_a, _i) {
      return _format_2('<tr><th scope="row">%</th>%<tr>', [
        _printString_1(_i),
        _stringCatenate_1(_collect_2(_a, function (_b) {
          return _format_2("<td>%</td>", [_b]);
        })),
      ]);
    });
    return _format_2('<table class="TableData">\n%\n%\n</table>', [
      _h,
      _unlines_1(_r),
    ]);
  },
], [["rank"], ["unused"], "eyA6dW51c2VkIHwKCQkyCgl9", function (_unused) {
  return 2n;
}], [
  ["rows"],
  ["self", "i"],
  "eyA6c2VsZiA6aSB8CgkJVGFibGUoCgkJCXNlbGYuY2VsbE1hdHJpeC5yb3dzKGkpLAoJCQlzZWxmLmNvbHVtbkxhYmVscywKCQkJc2VsZi5jb2x1bW5UeXBlcwoJCSkKCX0=",
  function (_self, _i) {
    return _Table_3(
      _rows_2(_cellMatrix_1(_self), _i),
      _columnLabels_1(_self),
      _columnTypes_1(_self),
    );
  },
], [
  ["shape"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZWxsTWF0cml4LnNoYXBlCgl9",
  function (_self) {
    return _shape_1(_cellMatrix_1(_self));
  },
]]);
_declareMethodList_3(["Record"], "Table", [[
  ["Table", "asTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmtleXM7CgkJbGV0IHIgPSBjLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXNlbGYuYXQoZWFjaCkKCQl9LnRyYW5zcG9zZTsKCQlUYWJsZShyLCBjKQoJfQ==",
  function (_self) {
    let _c = _keys_1(_self);
    let _r = _transpose_1(_collect_2(_c, function (_each) {
      return _at_2(_self, _each);
    }));
    return _Table_2(_r, _c);
  },
]]);
_declareMethodList_3(["List"], "Table", [[
  ["Table"],
  ["self", "columnLabels", "columnTypes"],
  "eyA6c2VsZiA6Y29sdW1uTGFiZWxzIDpjb2x1bW5UeXBlcyB8CgkJc2VsZi5hc3NlcnRJc01hdHJpeCgnVGFibGUnKTsKCQl1bmNoZWNrZWRUYWJsZShzZWxmLCBjb2x1bW5MYWJlbHMsIGNvbHVtblR5cGVzKQoJfQ==",
  function (_self, _columnLabels, _columnTypes) {
    _assertIsMatrix_2(_self, "Table");
    return _uncheckedTable_3(_self, _columnLabels, _columnTypes);
  },
], [
  ["Table"],
  ["self", "columnLabels"],
  "eyA6c2VsZiA6Y29sdW1uTGFiZWxzIHwKCQlUYWJsZShzZWxmLCBjb2x1bW5MYWJlbHMsIHNlbGZbMV0uY29sbGVjdCh0eXBlTmFtZS8xKSkKCX0=",
  function (_self, _columnLabels) {
    return _Table_3(
      _self,
      _columnLabels,
      _collect_2(_at_2(_self, 1n), _typeName_1),
    );
  },
], [
  ["Table"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCWxldCBuID0gc2VsZi5hbnlPbmUuc2l6ZTsKCQkJVGFibGUoc2VsZiwgWzEgLi4gbl0uY29sbGVjdChpbnRlZ2VyU3RyaW5nLzEpKQoJCX0gewoJCQlzZWxmLmFsbFNhdGlzZnkoaXNEaWN0aW9uYXJ5LzEpLmlmIHsKCQkJCWxldCBjID0gc2VsZi5hbnlPbmUua2V5czsKCQkJCWxldCByID0gc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCWMuY29sbGVjdCB7IDprIHwgZWFjaC5hdChrKSB9CgkJCQl9OwoJCQkJVGFibGUociwgYykKCQkJfSB7CgkJCQlzZWxmLmVycm9yKCdUYWJsZTogaW52YWxpZCBkYXRhJykKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isMatrix_1(_self), function () {
      let _n = _size_1(_anyOne_1(_self));
      return _Table_2(
        _self,
        _collect_2(_listRange_2(1n, _n), _integerString_1),
      );
    }, function () {
      return _if_3(_allSatisfy_2(_self, _isDictionary_1), function () {
        let _c = _keys_1(_anyOne_1(_self));
        let _r = _collect_2(_self, function (_each) {
          return _collect_2(_c, function (_k) {
            return _at_2(_each, _k);
          });
        });
        return _Table_2(_r, _c);
      }, function () {
        return _error_2(_self, "Table: invalid data");
      });
    });
  },
]]);

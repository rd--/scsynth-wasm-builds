_declareType_6(
  "SortedList",
  false,
  "SortedList",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@Do",
    "@At",
    "@Indices",
    "@Collection",
    "@Add",
    "@Remove",
    "@Sequence",
  ],
  ["collection", "sortFunction"],
  "List",
);
_declareMethodList_3(["SortedList"], "SortedList", [[
  ["List", "sortedListToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLmNvcHkKCX0=",
  function (_self) {
    return _copy_1(_collection_1(_self));
  },
], [
  ["addInPlace"],
  ["self", "item"],
  "eyA6c2VsZiA6aXRlbSB8CgkJc2VsZi5jb2xsZWN0aW9uLmlzRW1wdHkuaWYgewoJCQlzZWxmLmNvbGxlY3Rpb24uYWRkIShpdGVtKQoJCX0gewoJCQlsZXQgbmV4dEluZGV4ID0gc2VsZi5pbmRleEZvckluc2VydGluZyhpdGVtKTsKCQkJc2VsZi5jb2xsZWN0aW9uLmluc2VydEF0IShpdGVtLCBuZXh0SW5kZXgpCgkJfQoJfQ==",
  function (_self, _item) {
    return _if_3(_isEmpty_1(_collection_1(_self)), function () {
      return _addInPlace_2(_collection_1(_self), _item);
    }, function () {
      let _nextIndex = _indexForInserting_2(_self, _item);
      return _insertAtInPlace_3(_collection_1(_self), _item, _nextIndex);
    });
  },
], [
  ["addAllInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCSgKCQkJYUNvbGxlY3Rpb24uc2l6ZSA+IChzZWxmLmNvbGxlY3Rpb24uc2l6ZSAvLyAzTCkKCQkpLmlmIHsKCQkJc2VsZi5jb2xsZWN0aW9uLmFkZEFsbCEoYUNvbGxlY3Rpb24pOwoJCQlzZWxmLmNvbGxlY3Rpb24uc29ydEJ5IShzZWxmLnNvcnRGdW5jdGlvbikKCQl9IHsKCQkJYUNvbGxlY3Rpb24uZG8geyA6ZWFjaCB8CgkJCQlzZWxmLmFkZCEoZWFjaCkKCQkJfQoJCX07CgkJYUNvbGxlY3Rpb24KCX0=",
  function (_self, _aCollection) {
    _if_3(
      _greaterThanSign_2(
        _size_1(_aCollection),
        _solidusSolidus_2(_size_1(_collection_1(_self)), 3n),
      ),
      function () {
        _addAllInPlace_2(_collection_1(_self), _aCollection);
        return _sortByInPlace_2(_collection_1(_self), _sortFunction_1(_self));
      },
      function () {
        return _do_2(_aCollection, function (_each) {
          return _addInPlace_2(_self, _each);
        });
      },
    );
    return _aCollection;
  },
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCXNlbGYuY29sbGVjdGlvbi5hdElmQWJzZW50KGluZGV4LCBpZkFic2VudC8wKQoJfQ==",
  function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    );

    return _atIfAbsent_3(_collection_1(_self), _index, _ifAbsent_0);
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYKCQkuY29sbGVjdGlvbgoJCS5jb2xsZWN0KGFGdW5jdGlvbi8xKQoJCS5Tb3J0ZWRMaXN0KHNlbGYuc29ydEZ1bmN0aW9uKQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _SortedList_2(
      _collect_2(_collection_1(_self), _aFunction_1),
      _sortFunction_1(_self),
    );
  },
], [
  ["concatenation", "plusSignPlusSign"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWxldCBhbnN3ZXIgPSBzZWxmLmNvcHk7CgkJYW5zd2VyLmFkZEFsbCEoYUNvbGxlY3Rpb24pOwoJCWFuc3dlcgoJfQ==",
  function (_self, _aCollection) {
    let _answer = _copy_1(_self);
    _addAllInPlace_2(_answer, _aCollection);
    return _answer;
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY29sbGVjdGlvbi5kbyhhRnVuY3Rpb24vMSkKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_collection_1(_self), _aFunction_1);
  },
], [
  ["indexForInserting"],
  ["self", "newObject"],
  "eyA6c2VsZiA6bmV3T2JqZWN0IHwKCQlsZXQgbG93ID0gMTsKCQlsZXQgaGlnaCA9IHNlbGYuY29sbGVjdGlvbi5zaXplOwoJCWxldCBzb3J0RnVuY3Rpb24vMiA9IHNlbGYuc29ydEZ1bmN0aW9uOwoJCWxldCBmID0geyA6YSA6YiB8CgkJCWEgPSBiIHwgewoJCQkJc29ydEZ1bmN0aW9uKGEsIGIpCgkJCX0KCQl9OwoJCWxldCBpbmRleCA9IG5pbDsKCQl7CgkJCWluZGV4IDo9IGhpZ2ggKyBsb3cgLy8gMjsKCQkJZihsb3csIGhpZ2gpCgkJfS53aGlsZVRydWUgewoJCQlsZXQgZXhpc3RpbmdPYmplY3QgPSBzZWxmLmNvbGxlY3Rpb25baW5kZXhdOwoJCQlmKGV4aXN0aW5nT2JqZWN0LCBuZXdPYmplY3QpLmlmIHsKCQkJCWxvdyA6PSBpbmRleCArIDEKCQkJfSB7CgkJCQloaWdoIDo9IGluZGV4IC0gMQoJCQl9CgkJfTsKCQlsb3cKCX0=",
  function (_self, _newObject) {
    let _low = 1n;
    let _high = _size_1(_collection_1(_self));
    let _sortFunction_2 = _sortFunction_1(_self);
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Initializer: _sortFunction_2",
    );
    let _f_2 = function (_a, _b) {
      return _verticalLine_2(_equalsSign_2(_a, _b), function () {
        return _sortFunction_2(_a, _b);
      });
    };
    sl.splArityCheck(
      _f_2,
      2,
      "Initializer: _f_2",
    );
    let _index = null;
    _whileTrue_2(function () {
      _index = _solidusSolidus_2(_plusSign_2(_high, _low), 2n);
      return _f_2(_low, _high);
    }, function () {
      let _existingObject = _at_2(_collection_1(_self), _index);
      return _if_3(_f_2(_existingObject, _newObject), function () {
        return _low = _plusSign_2(_index, 1n);
      }, function () {
        return _high = _hyphenMinus_2(_index, 1n);
      });
    });
    return _low;
  },
], [
  ["indexOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBpID0gc2VsZi5pbmRleEZvckluc2VydGluZyhhbk9iamVjdCk7CgkJKAoJCQlpID49IDJMICYgewoJCQkJc2VsZltpIC0gMV0gPSBhbk9iamVjdAoJCQl9CgkJKS5pZiB7CgkJCWkgLSAxTAoJCX0gewoJCQkwTAoJCX0KCX0=",
  function (_self, _anObject) {
    let _i = _indexForInserting_2(_self, _anObject);
    return _if_3(
      _ampersand_2(_greaterThanSignEqualsSign_2(_i, 2n), function () {
        return _equalsSign_2(_at_2(_self, _hyphenMinus_2(_i, 1n)), _anObject);
      }),
      function () {
        return _hyphenMinus_2(_i, 1n);
      },
      function () {
        return 0n;
      },
    );
  },
], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbi5pc09kZC5pZiB7CgkJCXNlbGZbbiAvLyAyICsgMV0KCQl9IHsKCQkJbGV0IGkgPSBuIC8vIDI7CgkJCShzZWxmW2ldICsgc2VsZltpICsgMV0pIC8gMgoJCX0KCX0=",
  function (_self) {
    let _n = _size_1(_self);
    return _if_3(_isOdd_1(_n), function () {
      return _at_2(_self, _plusSign_2(_solidusSolidus_2(_n, 2n), 1n));
    }, function () {
      let _i = _solidusSolidus_2(_n, 2n);
      return _solidus_2(
        _plusSign_2(_at_2(_self, _i), _at_2(_self, _plusSign_2(_i, 1n))),
        2n,
      );
    });
  },
], [
  ["occurrencesOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBpID0gc2VsZi5pbmRleE9mKGFuT2JqZWN0KTsKCQkoaSA9IDBMKS5pZiB7CgkJCTBMCgkJfSB7CgkJCWxldCBqID0gaTsKCQkJbGV0IGMgPSBzZWxmLmNvbGxlY3Rpb247CgkJCXsKCQkJCWogOj0gaiAtIDFMOwoJCQkJaiA+IDAgJiB7CgkJCQkJY1tqXSA9IGFuT2JqZWN0CgkJCQl9CgkJCX0ud2hpbGVUcnVlOwoJCQlpIC0gagoJCX0KCX0=",
  function (_self, _anObject) {
    let _i = _indexOf_2(_self, _anObject);
    return _if_3(_equalsSign_2(_i, 0n), function () {
      return 0n;
    }, function () {
      let _j = _i;
      let _c = _collection_1(_self);
      _whileTrue_1(function () {
        _j = _hyphenMinus_2(_j, 1n);
        return _ampersand_2(_greaterThanSign_2(_j, 0n), function () {
          return _equalsSign_2(_at_2(_c, _j), _anObject);
        });
      });
      return _hyphenMinus_2(_i, _j);
    });
  },
], [
  ["quantile"],
  ["self", "p", "o"],
  "eyA6c2VsZiA6cCA6byB8CgkJcC5pc0NvbGxlY3Rpb24uaWYgewoJCQlwLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlzZWxmLnF1YW50aWxlKGVhY2gsIG8pCgkJCX0KCQl9IHsKCQkJbGV0IHkgPSBzZWxmOwoJCQlsZXQgbiA9IHkuc2l6ZTsKCQkJKHAgPSAwKS5pZiB7CgkJCQl5WzFdCgkJCX0gewoJCQkJKHAgPSAxKS5pZiB7CgkJCQkJeVtuXQoJCQkJfSB7CgkJCQkJbGV0IFthLCBiXSA9IG9bMV07CgkJCQkJbGV0IFtjLCBkXSA9IG9bMl07CgkJCQkJbGV0IHIgPSBhICsgKChuICsgYikgKiBwKTsKCQkJCQlsZXQgZiA9IHIuZnJhY3Rpb25hbFBhcnQ7CgkJCQkJbGV0IGkwID0gci5mbG9vci5tYXgoMSk7CgkJCQkJbGV0IGkxID0gci5jZWlsaW5nLm1pbihuKTsKCQkJCQl5W2kwXSArICgoeVtpMV0gLSB5W2kwXSkgKiAoYyArIChkICogZikpKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self, _p, _o) {
    return _if_3(_isCollection_1(_p), function () {
      return _collect_2(_p, function (_each) {
        return _quantile_3(_self, _each, _o);
      });
    }, function () {
      let _y = _self;
      let _n = _size_1(_y);
      return _if_3(_equalsSign_2(_p, 0n), function () {
        return _at_2(_y, 1n);
      }, function () {
        return _if_3(_equalsSign_2(_p, 1n), function () {
          return _at_2(_y, _n);
        }, function () {
          let __SplVar1 = _assertIsOfSize_2(_at_2(_o, 1n), 2n);
          let _a = _at_2(__SplVar1, 1n);
          let _b = _at_2(__SplVar1, 2n);
          let __SplVar2 = _assertIsOfSize_2(_at_2(_o, 2n), 2n);
          let _c = _at_2(__SplVar2, 1n);
          let _d = _at_2(__SplVar2, 2n);
          let _r = _plusSign_2(_a, _asterisk_2(_plusSign_2(_n, _b), _p));
          let _f = _fractionalPart_1(_r);
          let _i0 = _max_2(_floor_1(_r), 1n);
          let _i1 = _min_2(_ceiling_1(_r), _n);
          return _plusSign_2(
            _at_2(_y, _i0),
            _asterisk_2(
              _hyphenMinus_2(_at_2(_y, _i1), _at_2(_y, _i0)),
              _plusSign_2(_c, _asterisk_2(_d, _f)),
            ),
          );
        });
      });
    });
  },
], [
  ["removeIfAbsentInPlace"],
  ["self", "oldObject", "anExceptionFunction/0"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IDphbkV4Y2VwdGlvbkZ1bmN0aW9uLzAgfAoJCWxldCBpID0gc2VsZi5pbmRleE9mKG9sZE9iamVjdCk7CgkJKGkgPSAwKS5pZiB7CgkJCWFuRXhjZXB0aW9uRnVuY3Rpb24oKQoJCX0gewoJCQlzZWxmLmNvbGxlY3Rpb24ucmVtb3ZlQXQhKGkpCgkJfQoJfQ==",
  function (_self, _oldObject, _anExceptionFunction_0) {
    sl.splArityCheck(
      _anExceptionFunction_0,
      0,
      "Function definition: _self, _oldObject, _anExceptionFunction_0",
    );

    let _i = _indexOf_2(_self, _oldObject);
    return _if_3(_equalsSign_2(_i, 0n), function () {
      return _anExceptionFunction_0();
    }, function () {
      return _removeAtInPlace_2(_collection_1(_self), _i);
    });
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLnNpemUKCX0=",
  function (_self) {
    return _size_1(_collection_1(_self));
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlTb3J0ZWRMaXN0LzAuZW1wdHlTcGVjaWVzCgl9",
  function (_unused) {
    return _emptySpecies_1(_SortedList_0);
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc29ydEZ1bmN0aW9uID09IHByZWNlZGVzLzIpLmlmIHsKCQkJJ1NvcnRlZExpc3QoJSknLmZvcm1hdChbc2VsZi5jb2xsZWN0aW9uXSkKCQl9IHsKCQkJJ1NvcnRlZExpc3QoJSwgJSknLmZvcm1hdCgKCQkJCVsKCQkJCQlzZWxmLmNvbGxlY3Rpb24sCgkJCQkJc2VsZi5zb3J0RnVuY3Rpb24ubmFtZQoJCQkJXQoJCQkpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(
      _equalsSignEqualsSign_2(_sortFunction_1(_self), _precedes_2),
      function () {
        return _format_2("SortedList(%)", [_collection_1(_self)]);
      },
      function () {
        return _format_2("SortedList(%, %)", [
          _collection_1(_self),
          _name_1(_sortFunction_1(_self)),
        ]);
      },
    );
  },
]]);
_declareMethodList_3(["Void"], "SortedList", [[
  ["SortedList", "emptySortedList"],
  [],
  "ewoJCXVuY2hlY2tlZFNvcnRlZExpc3QoW10sIHByZWNlZGVzLzIpCgl9",
  function () {
    return _uncheckedSortedList_2([], _precedes_2);
  },
]]);
_declareMethodList_3(["List"], "SortedList", [[
  ["SortedList", "listToSortedList"],
  ["self"],
  "eyA6c2VsZiB8CgkJU29ydGVkTGlzdChzZWxmLCBwcmVjZWRlcy8yKQoJfQ==",
  function (_self) {
    return _SortedList_2(_self, _precedes_2);
  },
], [
  ["SortedList", "listToSortedList"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCW5ld1NvcnRlZExpc3QoKS5pbml0aWFsaXplU2xvdHMoCgkJCXNlbGYuY29weS5zb3J0QnkhKHNvcnRGdW5jdGlvbi8yKSwKCQkJc29ydEZ1bmN0aW9uLzIKCQkpCgl9",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _initializeSlots_3(
      _newSortedList_0(),
      _sortByInPlace_2(_copy_1(_self), _sortFunction_2),
      _sortFunction_2,
    );
  },
]]);
_declareMethodList_3(["@Collection"], "SortedList", [[
  ["SortedList", "collectionToSortedList"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCVNvcnRlZExpc3Qoc2VsZi5pdGVtcywgc29ydEZ1bmN0aW9uLzIpCgl9",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _SortedList_2(_items_1(_self), _sortFunction_2);
  },
], [
  ["SortedList", "collectionToSortedList"],
  ["self"],
  "eyA6c2VsZiB8CgkJU29ydGVkTGlzdChzZWxmLml0ZW1zKQoJfQ==",
  function (_self) {
    return _SortedList_1(_items_1(_self));
  },
]]);

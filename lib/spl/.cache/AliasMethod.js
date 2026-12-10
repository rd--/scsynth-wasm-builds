_declareType_6(
  "AliasMethod",
  false,
  "AliasMethod",
  ["@Object", "@Store", "@Equal", "@Iterator"],
  ["alias", "probability"],
  "List",
);
_declareMethodList_3(["AliasMethod"], "AliasMethod", [[
  ["next"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uZXh0UmFuZG9tKHN5c3RlbSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nextRandom_2(_self, _system);
  }, ["self"]),
], [
  ["nextRandom"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IGNvbHVtbiA9IHIubmV4dFJhbmRvbVNtYWxsSW50ZWdlcigxTCwgc2VsZi5wcm9iYWJpbGl0eS5zaXplKTsKCQlsZXQgY29pblRvc3MgPSByLm5leHRSYW5kb21GbG9hdCA8IHNlbGYucHJvYmFiaWxpdHlbY29sdW1uXTsKCQljb2luVG9zcy5pZiB7CgkJCWNvbHVtbgoJCX0gewoJCQlzZWxmLmFsaWFzW2NvbHVtbl0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    let _column = _nextRandomSmallInteger_3(
      _r,
      1n,
      _size_1(_probability_1(_self)),
    );
    let _coinToss = _lessThanSign_2(
      _nextRandomFloat_1(_r),
      _at_2(_probability_1(_self), _column),
    );
    return _if_3(
      _coinToss,
      sl.annotateFunction(function () {
        /* Statements */
        return _column;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_alias_1(_self), _column);
      }, []),
    );
  }, ["self", "r"]),
]]);
_declareMethodList_3(["List"], "AliasMethod", [[
  ["AliasMethod"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHByb2JhYmlsaXRpZXMgPSBzZWxmLmNvcHk7CgkJbGV0IGNvdW50ID0gcHJvYmFiaWxpdGllcy5zaXplOwoJCWxldCBwcm9iYWJpbGl0eSA9IExpc3QoY291bnQsIG5pbCk7CgkJbGV0IGFsaWFzID0gTGlzdChjb3VudCwgbmlsKTsKCQlsZXQgYXZlcmFnZSA9IDEuMCAvIGNvdW50OwoJCWxldCBzbWFsbCA9IFtdOwoJCWxldCBsYXJnZSA9IFtdOwoJCTFMLnRvRG8oY291bnQpIHsgOmkgfAoJCQkocHJvYmFiaWxpdGllc1tpXSA+PSBhdmVyYWdlKS5pZiB7CgkJCQlsYXJnZS5hZGRMYXN0IShpKQoJCQl9IHsKCQkJCXNtYWxsLmFkZExhc3QhKGkpCgkJCX0KCQl9OwoJCXsKCQkJc21hbGwuaXNFbXB0eSB8IHsKCQkJCWxhcmdlLmlzRW1wdHkKCQkJfQoJCX0ud2hpbGVGYWxzZSB7CgkJCWxldCBsZXNzID0gc21hbGwucmVtb3ZlTGFzdCE7CgkJCWxldCBtb3JlID0gbGFyZ2UucmVtb3ZlTGFzdCE7CgkJCXByb2JhYmlsaXR5W2xlc3NdIDo9IHByb2JhYmlsaXRpZXNbbGVzc10gKiBjb3VudDsKCQkJYWxpYXNbbGVzc10gOj0gbW9yZTsKCQkJcHJvYmFiaWxpdGllc1ttb3JlXSA6PSBwcm9iYWJpbGl0aWVzW21vcmVdICsgcHJvYmFiaWxpdGllc1tsZXNzXSAtIGF2ZXJhZ2U7CgkJCShwcm9iYWJpbGl0aWVzW21vcmVdID49IGF2ZXJhZ2UpLmlmIHsKCQkJCWxhcmdlLmFkZExhc3QhKG1vcmUpCgkJCX0gewoJCQkJc21hbGwuYWRkTGFzdCEobW9yZSkKCQkJfQoJCX07CgkJewoJCQlzbWFsbC5pc0VtcHR5CgkJfS53aGlsZUZhbHNlIHsKCQkJcHJvYmFiaWxpdHlbc21hbGwucmVtb3ZlTGFzdCFdIDo9IDEuMAoJCX07CgkJewoJCQlsYXJnZS5pc0VtcHR5CgkJfS53aGlsZUZhbHNlIHsKCQkJcHJvYmFiaWxpdHlbbGFyZ2UucmVtb3ZlTGFzdCFdIDo9IDEuMAoJCX07CgkJdW5jaGVja2VkQWxpYXNNZXRob2QoYWxpYXMsIHByb2JhYmlsaXR5KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _probabilities = _copy_1(_self);
    let _count = _size_1(_probabilities);
    let _probability = _List_2(_count, null);
    let _alias = _List_2(_count, null);
    let _average = _solidus_2(1.0, _count);
    let _small = [];
    let _large = [];
    _toDo_3(
      1n,
      _count,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _greaterThanSignEqualsSign_2(_at_2(_probabilities, _i), _average),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_large, _i);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_small, _i);
          }, []),
        );
      }, ["i"]),
    );
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _isEmpty_1(_small),
          sl.annotateFunction(function () {
            /* Statements */
            return _isEmpty_1(_large);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _less = _removeLastInPlace_1(_small);
        let _more = _removeLastInPlace_1(_large);
        _putInPlace_3(
          _probability,
          _less,
          _asterisk_2(_at_2(_probabilities, _less), _count),
        );
        _putInPlace_3(_alias, _less, _more);
        _putInPlace_3(
          _probabilities,
          _more,
          _hyphenMinus_2(
            _plusSign_2(
              _at_2(_probabilities, _more),
              _at_2(_probabilities, _less),
            ),
            _average,
          ),
        );
        return _if_3(
          _greaterThanSignEqualsSign_2(_at_2(_probabilities, _more), _average),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_large, _more);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_small, _more);
          }, []),
        );
      }, []),
    );
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isEmpty_1(_small);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_probability, _removeLastInPlace_1(_small), 1.0);
      }, []),
    );
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isEmpty_1(_large);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_probability, _removeLastInPlace_1(_large), 1.0);
      }, []),
    );
    return _uncheckedAliasMethod_2(_alias, _probability);
  }, ["self"]),
]]);

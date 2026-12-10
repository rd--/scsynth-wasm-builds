_declareMethodList_3(["List"], "Apl", [[
  ["expand"],
  ["self", "counts"],
  "eyA6c2VsZiA6Y291bnRzIHwKCQlsZXQgaW5kZXggPSAwOwoJCWxldCB6ZXJvID0gc2VsZi5maXJzdC56ZXJvOwoJCWNvdW50cy5jb2xsZWN0Q2F0ZW5hdGUgeyA6ZWFjaCB8CgkJCShlYWNoID4gMCkuaWYgewoJCQkJaW5kZXggOj0gaW5kZXggKyAxOwoJCQkJTGlzdChlYWNoLCBzZWxmW2luZGV4XSkKCQkJfSB7CgkJCQlMaXN0KGVhY2guYWJzLm1heCgxKSwgemVybykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _counts) {
    /* Statements */
    let _index = 0n;
    let _zero = _zero_1(_first_1(_self));
    return _collectCatenate_2(
      _counts,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_each, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _index = _plusSign_2(_index, 1n);
            return _List_2(_each, _at_2(_self, _index));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _List_2(_max_2(_abs_1(_each), 1n), _zero);
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "counts"]),
], [
  ["find"],
  ["haystack", "needle"],
  "eyA6aGF5c3RhY2sgOm5lZWRsZSB8CgkJbGV0IG5lZWRsZVNpemUgPSBuZWVkbGUuc2l6ZTsKCQlsZXQgaGF5c3RhY2tTaXplID0gaGF5c3RhY2suc2l6ZTsKCQloYXlzdGFjay5pbmRpY2VzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWxldCBlbmRJbmRleCA9IGVhY2ggKyBuZWVkbGVTaXplIC0gMTsKCQkJKGVuZEluZGV4ID4gaGF5c3RhY2tTaXplKS5pZiB7CgkJCQkwCgkJCX0gewoJCQkJKG5lZWRsZSA9IGhheXN0YWNrLmNvcHlGcm9tVG8oZWFjaCwgZW5kSW5kZXgpKS5ib29sZQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_haystack, _needle) {
    /* Statements */
    let _needleSize = _size_1(_needle);
    let _haystackSize = _size_1(_haystack);
    return _collect_2(
      _indices_1(_haystack),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _endIndex = _hyphenMinus_2(_plusSign_2(_each, _needleSize), 1n);
        return _if_3(
          _greaterThanSign_2(_endIndex, _haystackSize),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _boole_1(
              _equalsSign_2(
                _needle,
                _copyFromTo_3(_haystack, _each, _endIndex),
              ),
            );
          }, []),
        );
      }, ["each"]),
    );
  }, ["haystack", "needle"]),
], [
  ["gradeDown"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0V2l0aEluZGljZXMuY29sbGVjdCh2YWx1ZS8xKS5yZXZlcnNlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reverse_1(_collect_2(_sortWithIndices_1(_self), _value_1));
  }, ["self"]),
], [
  ["gradeUp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0V2l0aEluZGljZXMuY29sbGVjdCh2YWx1ZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_sortWithIndices_1(_self), _value_1);
  }, ["self"]),
], [
  ["laminate"],
  ["alpha", "beta"],
  "eyA6YWxwaGEgOmJldGEgfAoJCVthbHBoYSwgYmV0YV0uZXh0ZW5kVG9CZU9mRXF1YWxTaXplCgl9",
  sl.annotateFunction(function (_alpha, _beta) {
    /* Statements */
    return _extendToBeOfEqualSize_1([_alpha, _beta]);
  }, ["alpha", "beta"]),
], [
  ["membership"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJYUNvbGxlY3Rpb24uaW5jbHVkZXMoZWFjaCkuYm9vbGUKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _boole_1(_includes_2(_aCollection, _each));
      }, ["each"]),
    );
  }, ["self", "aCollection"]),
], [
  ["partitionApl"],
  ["self", "aSequence"],
  "eyA6c2VsZiA6YVNlcXVlbmNlIHwKCQlsZXQgcHJldmlvdXMgPSAwOwoJCWxldCBzdGFydCA9IDE7CgkJbGV0IGFuc3dlciA9IFtdOwoJCWFTZXF1ZW5jZS53aXRoSW5kZXhEbyB7IDplYWNoIDppbmRleCB8CgkJCShlYWNoID4gcHJldmlvdXMgfCB7IGVhY2ggPSAwICYgeyBwcmV2aW91cyAhPSAwIH19KS5pZlRydWUgewoJCQkJKGluZGV4ID4gc3RhcnQgJiB7IHByZXZpb3VzICE9IDAgfSkuaWZUcnVlIHsKCQkJCQlhbnN3ZXIuYWRkIShzZWxmLmNvcHlGcm9tVG8oc3RhcnQsIGluZGV4IC0gMSkpCgkJCQl9OwoJCQkJc3RhcnQgOj0gaW5kZXgKCQkJfTsKCQkJcHJldmlvdXMgOj0gZWFjaAoJCX07CgkJKGFTZXF1ZW5jZS5sYXN0ICE9IDApLmlmVHJ1ZSB7CgkJCWFuc3dlci5hZGQhKHNlbGYuY29weUZyb21UbyhzdGFydCwgc2VsZi5zaXplKSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aSequence) {
    /* Statements */
    let _previous = 0n;
    let _start = 1n;
    let _answer = [];
    _withIndexDo_2(
      _aSequence,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        _ifTrue_2(
          _verticalLine_2(
            _greaterThanSign_2(_each, _previous),
            sl.annotateFunction(function () {
              /* Statements */
              return _ampersand_2(
                _equalsSign_2(_each, 0n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _exclamationMarkEqualsSign_2(_previous, 0n);
                }, []),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _ampersand_2(
                _greaterThanSign_2(_index, _start),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _exclamationMarkEqualsSign_2(_previous, 0n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(
                  _answer,
                  _copyFromTo_3(_self, _start, _hyphenMinus_2(_index, 1n)),
                );
              }, []),
            );
            return _start = _index;
          }, []),
        );
        return _previous = _each;
      }, ["each", "index"]),
    );
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_last_1(_aSequence), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _copyFromTo_3(_self, _start, _size_1(_self)),
        );
      }, []),
    );
    return _answer;
  }, ["self", "aSequence"]),
]]);
_declareMethodList_3(["String"], "Apl", [[
  ["expand"],
  ["self", "counts"],
  "eyA6c2VsZiA6Y291bnRzIHwKCQlzZWxmLmNoYXJhY3RlcnMuZXhwYW5kKGNvdW50cykuc3RyaW5nQ2F0ZW5hdGUKCX0=",
  sl.annotateFunction(function (_self, _counts) {
    /* Statements */
    return _stringCatenate_1(_expand_2(_characters_1(_self), _counts));
  }, ["self", "counts"]),
], [
  ["find"],
  ["haystack", "needle"],
  "eyA6aGF5c3RhY2sgOm5lZWRsZSB8CgkJaGF5c3RhY2suY2hhcmFjdGVycy5maW5kKG5lZWRsZS5jaGFyYWN0ZXJzKQoJfQ==",
  sl.annotateFunction(function (_haystack, _needle) {
    /* Statements */
    return _find_2(_characters_1(_haystack), _characters_1(_needle));
  }, ["haystack", "needle"]),
], [
  ["gradeDown"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmdyYWRlRG93bgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _gradeDown_1(_characters_1(_self));
  }, ["self"]),
], [
  ["gradeUp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmdyYWRlVXAKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _gradeUp_1(_characters_1(_self));
  }, ["self"]),
], [
  ["membership"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5jaGFyYWN0ZXJzLm1lbWJlcnNoaXAoYVN0cmluZy5jaGFyYWN0ZXJzKQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _membership_2(_characters_1(_self), _characters_1(_aString));
  }, ["self", "aString"]),
], [
  ["partitionApl"],
  ["self", "aSequence"],
  "eyA6c2VsZiA6YVNlcXVlbmNlIHwKCQlzZWxmLmNoYXJhY3RlcnMucGFydGl0aW9uQXBsKGFTZXF1ZW5jZSkuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5zdHJpbmdDYXRlbmF0ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aSequence) {
    /* Statements */
    return _collect_2(
      _partitionApl_2(_characters_1(_self), _aSequence),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _stringCatenate_1(_each);
      }, ["each"]),
    );
  }, ["self", "aSequence"]),
], [
  ["rank"],
  ["self"],
  "eyA6c2VsZiB8CgkJMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
], [
  ["shape"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuc2l6ZV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_size_1(_self)];
  }, ["self"]),
], [
  ["withCollect"],
  ["self", "aString", "aFunction/2"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuY2hhcmFjdGVycy53aXRoQ29sbGVjdChhU3RyaW5nLmNoYXJhY3RlcnMsIGFGdW5jdGlvbi8yKQoJfQ==",
  sl.annotateFunction(function (_self, _aString, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aString, _aFunction_2",
    ); /* Statements */
    return _withCollect_3(
      _characters_1(_self),
      _characters_1(_aString),
      _aFunction_2,
    );
  }, ["self", "aString", "aFunction/2"]),
]]);
_declareMethodList_3(["Function"], "Apl", [[
  ["fork"],
  ["g/2", "f/1", "h/1"],
  "eyA6Zy8yIDpmLzEgOmgvMSB8CgkJeyA6eCB8CgkJCWcoZih4KSwgaCh4KSkKCQl9Cgl9",
  sl.annotateFunction(function (_g_2, _f_1, _h_1) {
    sl.splArityCheck(_g_2, 2, "Function definition: _g_2, _f_1, _h_1");
    sl.splArityCheck(_f_1, 1, "Function definition: _g_2, _f_1, _h_1");
    sl.splArityCheck(
      _h_1,
      1,
      "Function definition: _g_2, _f_1, _h_1",
    ); /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _g_2(_f_1(_x), _h_1(_x));
    }, ["x"]);
  }, ["g/2", "f/1", "h/1"]),
]]);

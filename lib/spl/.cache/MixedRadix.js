_declareMethodList_3(["Integer", "@SmallInteger"], "MixedRadix", [[
  ["factorialExpansion"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSAxTDsKCQl7CgkJCXNlbGYgPiBrLiEKCQl9LndoaWxlVHJ1ZSB7CgkJCWsgOj0gayArIDFMCgkJfTsKCQlzZWxmLm51bWJlckRlY29tcG9zZSgKCQkJUmFuZ2UoaywgMUwsIC0xTCkuIQoJCSkud2l0aG91dExlYWRpbmdaZXJvZXMKCQkuSW50ZWdlclZlY3RvcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_self, _exclamationMark_1(_k));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _k = _plusSign_2(_k, 1n);
      }, []),
    );
    return _IntegerVector_1(
      _withoutLeadingZeroes_1(
        _numberDecompose_2(_self, _exclamationMark_1(_Range_3(_k, 1n, -1n))),
      ),
    );
  }, ["self"]),
], [
  ["factorialNumberSystemDecode"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGQgPSBzZWxmLmludGVnZXJEaWdpdHMucmV2ZXJzZTsKCQlsZXQgbiA9IGQuc2l6ZTsKCQkoZCAqIFsxTCAuLiBuXS4hKS5zdW0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _d = _reverse_1(_integerDigits_1(_self));
    let _n = _size_1(_d);
    return _sum_1(_asterisk_2(_d, _exclamationMark_1(_listRange_2(1n, _n))));
  }, ["self"]),
], [
  ["factorialNumberSystemEncode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mYWN0b3JpYWxFeHBhbnNpb24uZnJvbURpZ2l0cwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fromDigits_1(_factorialExpansion_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "MixedRadix", [[
  ["mixedRadixEncode"],
  ["self", "factors"],
  "eyA6c2VsZiA6ZmFjdG9ycyB8CgkJbGV0IGFuc3dlciA9IExpc3QoZmFjdG9ycy5zaXplLCBuaWwpOwoJCWZhY3RvcnMuc2l6ZS50b0J5RG8oMUwsIC0xTCkgeyA6aW5kZXggfAoJCQlhbnN3ZXJbaW5kZXhdIDo9IHNlbGYgJSBmYWN0b3JzW2luZGV4XTsKCQkJc2VsZiA6PSBzZWxmIC8vIGZhY3RvcnNbaW5kZXhdCgkJfTsKCQkoc2VsZiA+IDBMKS5pZlRydWUgewoJCQlhbnN3ZXIuYWRkRmlyc3QhKHNlbGYpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _factors) {
    /* Statements */
    let _answer = _List_2(_size_1(_factors), null);
    _toByDo_4(
      _size_1(_factors),
      1n,
      -1n,
      sl.annotateFunction(function (_index) {
        /* Statements */
        _putInPlace_3(
          _answer,
          _index,
          _percentSign_2(_self, _at_2(_factors, _index)),
        );
        return _self = _solidusSolidus_2(_self, _at_2(_factors, _index));
      }, ["index"]),
    );
    _ifTrue_2(
      _greaterThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addFirstInPlace_2(_answer, _self);
      }, []),
    );
    return _answer;
  }, ["self", "factors"]),
], [
  ["numberDecompose"],
  ["self", "u"],
  "eyA6c2VsZiA6dSB8CgkJKHNlbGYgPCAwKS5pZiB7CgkJCXNlbGYuLS5udW1iZXJEZWNvbXBvc2UodSkuLQoJCX0gewoJCQlsZXQgYW5zd2VyID0gW107CgkJCWxldCB4ID0gc2VsZjsKCQkJbGV0IGsgPSB1LnNpemU7CgkJCXUud2l0aEluZGV4RG8geyA6ZWFjaCA6aW5kZXggfAoJCQkJKGluZGV4ID0gaykuaWYgewoJCQkJCWFuc3dlci5hZGQhKHggLyBlYWNoKQoJCQkJfSB7CgkJCQkJbGV0IG4gPSAoeCAvIGVhY2gpLmZsb29yOwoJCQkJCXggOj0geCAtIChuICogZWFjaCk7CgkJCQkJYW5zd2VyLmFkZCEobikKCQkJCX0KCQkJfTsKCQkJYW5zd2VyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _u) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_1(_numberDecompose_2(_hyphenMinus_1(_self), _u));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        let _x = _self;
        let _k = _size_1(_u);
        _withIndexDo_2(
          _u,
          sl.annotateFunction(function (_each, _index) {
            /* Statements */
            return _if_3(
              _equalsSign_2(_index, _k),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_answer, _solidus_2(_x, _each));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _n = _floor_1(_solidus_2(_x, _each));
                _x = _hyphenMinus_2(_x, _asterisk_2(_n, _each));
                return _addInPlace_2(_answer, _n);
              }, []),
            );
          }, ["each", "index"]),
        );
        return _answer;
      }, []),
    );
  }, ["self", "u"]),
]]);
_declareMethodList_3(["@Sequence"], "MixedRadix", [[
  ["mixedRadixDecode"],
  ["self", "factors"],
  "eyA6c2VsZiA6ZmFjdG9ycyB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWxldCBhbnN3ZXIgPSAwTDsKCQkJbGV0IGJhc2UgPSAxTDsKCQkJbGV0IGsgPSBmYWN0b3JzLnNpemUubWluKGVhY2guc2l6ZSk7CgkJCWxldCBwcmVmaXggPSBlYWNoLnNpemUgLSBmYWN0b3JzLnNpemU7CgkJCShwcmVmaXggPiAxTCkuaWZUcnVlIHsKCQkJCWVhY2guZXJyb3IoJ21peGVkUmFkaXhEZWNvZGU6IHNlcXVlbmNlIHRvbyBsb25nJykKCQkJfTsKCQkJay50b0J5RG8oMUwsIC0xTCkgeyA6aW5kZXggfAoJCQkJYW5zd2VyIDo9IGFuc3dlciArIChlYWNoW2luZGV4ICsgcHJlZml4XSAqIGJhc2UpOwoJCQkJYmFzZSA6PSBiYXNlICogZmFjdG9yc1tpbmRleF0KCQkJfTsKCQkJKHByZWZpeCA9IDFMKS5pZlRydWUgewoJCQkJYW5zd2VyIDo9IGFuc3dlciArIChlYWNoWzFMXSAqIGJhc2UpCgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _factors) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _answer = 0n;
        let _base = 1n;
        let _k = _min_2(_size_1(_factors), _size_1(_each));
        let _prefix = _hyphenMinus_2(_size_1(_each), _size_1(_factors));
        _ifTrue_2(
          _greaterThanSign_2(_prefix, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_each, "mixedRadixDecode: sequence too long");
          }, []),
        );
        _toByDo_4(
          _k,
          1n,
          -1n,
          sl.annotateFunction(function (_index) {
            /* Statements */
            _answer = _plusSign_2(
              _answer,
              _asterisk_2(_at_2(_each, _plusSign_2(_index, _prefix)), _base),
            );
            return _base = _asterisk_2(_base, _at_2(_factors, _index));
          }, ["index"]),
        );
        _ifTrue_2(
          _equalsSign_2(_prefix, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer = _plusSign_2(
              _answer,
              _asterisk_2(_at_2(_each, 1n), _base),
            );
          }, []),
        );
        return _answer;
      }, ["each"]),
    );
  }, ["self", "factors"]),
], [
  ["numberCompose"],
  ["c", "u"],
  "eyA6YyA6dSB8CgkJKGMgKiB1Lmxhc3QoYy5zaXplKSkuc3VtCgl9",
  sl.annotateFunction(function (_c, _u) {
    /* Statements */
    return _sum_1(_asterisk_2(_c, _last_2(_u, _size_1(_c))));
  }, ["c", "u"]),
]]);
_declareMethodList_3(["@Collection"], "MixedRadix", [[
  ["factorialNumberSystemDecode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGZhY3RvcmlhbE51bWJlclN5c3RlbURlY29kZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _factorialNumberSystemDecode_1);
  }, ["self"]),
], [
  ["factorialNumberSystemEncode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGZhY3RvcmlhbE51bWJlclN5c3RlbUVuY29kZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _factorialNumberSystemEncode_1);
  }, ["self"]),
]]);

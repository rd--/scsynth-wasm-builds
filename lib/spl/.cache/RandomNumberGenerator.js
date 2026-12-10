_declareTrait_2("@RandomNumberGenerator", "RandomNumberGenerator");
_declareMethodList_3(["@RandomNumberGenerator"], "RandomNumberGenerator", [[
  ["initializeInPlace"],
  ["self", "seed"],
  "eyA6c2VsZiA6c2VlZCB8CgkJc2VsZi5zZWVkIDo9IHNlZWQ7CgkJc2VsZi5yZXNldCE7CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _seed) {
    /* Statements */
    _seedMutateInPlace_2(_self, _seed);
    _resetInPlace_1(_self);
    return _self;
  }, ["self", "seed"]),
], [
  ["isRandomNumberGenerator"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["next"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uZXh0UmFuZG9tRmxvYXQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nextRandomFloat_1(_self);
  }, ["self"]),
], [
  ["nextRandomFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignQFJhbmRvbU51bWJlckdlbmVyYXRvcj4+bmV4dFJhbmRvbUZsb2F0OiB0eXBlIHJlc3BvbnNpYmlsaXR5JykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(
      _self,
      "@RandomNumberGenerator>>nextRandomFloat: type responsibility",
    );
  }, ["self"]),
], [
  ["nextRandomFloat"],
  ["self", "min", "max"],
  "eyA6c2VsZiA6bWluIDptYXggfAoJCXNlbGYubmV4dFJhbmRvbUZsb2F0ICogKG1heCAtIG1pbikgKyBtaW4KCX0=",
  sl.annotateFunction(function (_self, _min, _max) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(_nextRandomFloat_1(_self), _hyphenMinus_2(_max, _min)),
      _min,
    );
  }, ["self", "min", "max"]),
], [
  ["nextRandomSmallInteger"],
  ["self", "min", "max"],
  "eyA6c2VsZiA6bWluIDptYXggfAoJCXNlbGYubmV4dFJhbmRvbUZsb2F0KAoJCQlTbWFsbEludGVnZXIobWluKSwKCQkJU21hbGxJbnRlZ2VyKG1heCkgKyAxLjAKCQkpLmZsb29yCgl9",
  sl.annotateFunction(function (_self, _min, _max) {
    /* Statements */
    return _floor_1(
      _nextRandomFloat_3(
        _self,
        _SmallInteger_1(_min),
        _plusSign_2(_SmallInteger_1(_max), 1.0),
      ),
    );
  }, ["self", "min", "max"]),
], [
  ["randomBit"],
  ["self", "probablity", "shape"],
  "eyA6c2VsZiA6cHJvYmFibGl0eSA6c2hhcGUgfAoJCXNlbGYucmFuZG9tQm9vbGVhbihwcm9iYWJsaXR5LCBzaGFwZSkuYm9vbGUKCX0=",
  sl.annotateFunction(function (_self, _probablity, _shape) {
    /* Statements */
    return _boole_1(_randomBoolean_3(_self, _probablity, _shape));
  }, ["self", "probablity", "shape"]),
], [
  ["randomBoolean"],
  ["self", "probablity", "shape"],
  "eyA6c2VsZiA6cHJvYmFibGl0eSA6c2hhcGUgfAoJCXsKCQkJKHNlbGYubmV4dFJhbmRvbUZsb2F0IDwgcHJvYmFibGl0eSkKCQl9ICEgc2hhcGUKCX0=",
  sl.annotateFunction(function (_self, _probablity, _shape) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return (_lessThanSign_2(_nextRandomFloat_1(_self), _probablity));
      }, []),
      _shape,
    );
  }, ["self", "probablity", "shape"]),
], [
  ["randomByteArray"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5yYW5kb21TbWFsbEludGVnZXIoWzBMLCAyNTVMXSwgbikuQnl0ZUFycmF5Cgl9",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _ByteArray_1(_randomSmallInteger_3(_self, [0n, 255n], _n));
  }, ["self", "n"]),
], [
  ["randomColour"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCXsKCQkJUmdiQ29sb3VyKAoJCQkJc2VsZi5yYW5kb21SZWFsKFswLjAsIDEuMF0sIFszXSksCgkJCQlzZWxmLnJhbmRvbVJlYWwoWzAuMCwgMS4wXSwgW10pCgkJCSkKCQl9ICEgc2hhcGUKCX0=",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _RgbColour_2(
          _randomReal_3(_self, [0.0, 1.0], [3n]),
          _randomReal_3(_self, [0.0, 1.0], []),
        );
      }, []),
      _shape,
    );
  }, ["self", "shape"]),
], [
  ["randomComplex"],
  ["self", "range", "shape"],
  "eyA6c2VsZiA6cmFuZ2UgOnNoYXBlIHwKCQlsZXQgW21pbiwgbWF4XSA9IHJhbmdlOwoJCUNvbXBsZXgoCgkJCXNlbGYucmFuZG9tUmVhbChbbWluLnJlYWwsIG1heC5yZWFsXSwgc2hhcGUpLAoJCQlzZWxmLnJhbmRvbVJlYWwoW21pbi5pbWFnaW5hcnksIG1heC5pbWFnaW5hcnldLCBzaGFwZSkKCQkpCgl9",
  sl.annotateFunction(function (_self, _range, _shape) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_range, 2n);
    let _min = _at_2(__SplVar1, 1n);
    let _max = _at_2(__SplVar1, 2n);
    return _Complex_2(
      _randomReal_3(_self, [_real_1(_min), _real_1(_max)], _shape),
      _randomReal_3(_self, [_imaginary_1(_min), _imaginary_1(_max)], _shape),
    );
  }, ["self", "range", "shape"]),
], [
  ["randomCycle"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlhbkludGVnZXIuaW90YS5zYXR0b2xvU2h1ZmZsZSEoc2VsZikuUGVybXV0YXRpb24KCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _Permutation_1(_sattoloShuffleInPlace_2(_iota_1(_anInteger), _self));
  }, ["self", "anInteger"]),
], [
  ["randomInteger"],
  ["self", "range", "shape"],
  "eyA6c2VsZiA6cmFuZ2UgOnNoYXBlIHwKCQlsZXQgW2EsIGJdID0gcmFuZ2U7CgkJKAoJCQlhLmlzU21hbGxJbnRlZ2VyVmFsdWVkTnVtYmVyICYgewoJCQkJYi5pc1NtYWxsSW50ZWdlclZhbHVlZE51bWJlcgoJCQl9CgkJKS5pZiB7CgkJCXNlbGYucmFuZG9tU21hbGxJbnRlZ2VyKHJhbmdlLCBzaGFwZSkKCQl9IHsKCQkJc2VsZi5yYW5kb21MYXJnZUludGVnZXIocmFuZ2UsIHNoYXBlKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _range, _shape) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_range, 2n);
    let _a = _at_2(__SplVar2, 1n);
    let _b = _at_2(__SplVar2, 2n);
    return _if_3(
      _ampersand_2(
        _isSmallIntegerValuedNumber_1(_a),
        sl.annotateFunction(function () {
          /* Statements */
          return _isSmallIntegerValuedNumber_1(_b);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _randomSmallInteger_3(_self, _range, _shape);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _randomLargeInteger_3(_self, _range, _shape);
      }, []),
    );
  }, ["self", "range", "shape"]),
], [
  ["randomLargeInteger"],
  ["self", "range", "shape"],
  "eyA6c2VsZiA6cmFuZ2UgOnNoYXBlIHwKCQlsZXQgW2EsIGJdID0gcmFuZ2U7CgkJewoJCQlhICsgc2VsZi5yYW5kb21MYXJnZUludGVnZXJVcFRvKGIgLSBhKQoJCX0gISBzaGFwZQoJfQ==",
  sl.annotateFunction(function (_self, _range, _shape) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_range, 2n);
    let _a = _at_2(__SplVar3, 1n);
    let _b = _at_2(__SplVar3, 2n);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _a,
          _randomLargeIntegerUpTo_2(_self, _hyphenMinus_2(_b, _a)),
        );
      }, []),
      _shape,
    );
  }, ["self", "range", "shape"]),
], [
  ["randomLargeIntegerUpTo"],
  ["self", "u"],
  "eyA6c2VsZiA6dSB8CgkJbGV0IGsgPSB1LmRpZ2l0TGVuZ3RoOwoJCWxldCBoID0gdS5oaWdoQml0T2ZJbnRlZ2VyOwoJCWxldCBtID0gKDJMIF4gaCkgLSAxTDsKCQlsZXQgeCA9IG5pbDsKCQl7CgkJCWxldCBieXRlcyA9IHNlbGYucmFuZG9tQnl0ZUFycmF5KGspOwoJCQl4IDo9IGJ5dGVzLmRlY29kZUludGVnZXIodHJ1ZSkuYml0QW5kKG0pOwoJCQl4IDw9IDBMIHx8ICh4ID4gdSkKCQl9LndoaWxlVHJ1ZTsKCQl4Cgl9",
  sl.annotateFunction(function (_self, _u) {
    /* Statements */
    let _k = _digitLength_1(_u);
    let _h = _highBitOfInteger_1(_u);
    let _m = _hyphenMinus_2(_circumflexAccent_2(2n, _h), 1n);
    let _x = null;
    _whileTrue_1(sl.annotateFunction(function () {
      /* Statements */
      let _bytes = _randomByteArray_2(_self, _k);
      _x = _bitAnd_2(_decodeInteger_2(_bytes, true), _m);
      return _verticalLineVerticalLine_2(
        _lessThanSignEqualsSign_2(_x, 0n),
        _greaterThanSign_2(_x, _u),
      );
    }, []));
    return _x;
  }, ["self", "u"]),
], [
  ["randomPermutation"],
  ["self", "anInteger", "shape"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDpzaGFwZSB8CgkJewoJCQlzZWxmLmZpc2hlcllhdGVzU2h1ZmZsZSEoYW5JbnRlZ2VyLmlvdGEpLlBlcm11dGF0aW9uCgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _anInteger, _shape) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _Permutation_1(
          _fisherYatesShuffleInPlace_2(_self, _iota_1(_anInteger)),
        );
      }, []),
      _shape,
    );
  }, ["self", "anInteger", "shape"]),
], [
  ["randomPermutation"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnJhbmRvbVBlcm11dGF0aW9uKGFuSW50ZWdlciwgW10pCgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _randomPermutation_3(_self, _anInteger, []);
  }, ["self", "anInteger"]),
], [
  ["randomPermutationList"],
  ["self", "anInteger", "shape"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDpzaGFwZSB8CgkJc2VsZi5yYW5kb21QZXJtdXRhdGlvbihhbkludGVnZXIsIHNoYXBlKS5jb2xsZWN0KHBlcm11dGF0aW9uTGlzdC8xKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger, _shape) {
    /* Statements */
    return _collect_2(
      _randomPermutation_3(_self, _anInteger, _shape),
      _permutationList_1,
    );
  }, ["self", "anInteger", "shape"]),
], [
  ["randomPermutationList"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnJhbmRvbVBlcm11dGF0aW9uKGFuSW50ZWdlciwgW10pLnBlcm11dGF0aW9uTGlzdAoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _permutationList_1(_randomPermutation_3(_self, _anInteger, []));
  }, ["self", "anInteger"]),
], [
  ["randomReal"],
  ["self", "range", "shape"],
  "eyA6c2VsZiA6cmFuZ2UgOnNoYXBlIHwKCQlsZXQgbWluID0gcmFuZ2UubWluOwoJCWxldCBtYXggPSByYW5nZS5tYXg7CgkJewoJCQlzZWxmLm5leHRSYW5kb21GbG9hdChtaW4sIG1heCkKCQl9ICEgc2hhcGUKCX0=",
  sl.annotateFunction(function (_self, _range, _shape) {
    /* Statements */
    let _min = _min_1(_range);
    let _max = _max_1(_range);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _nextRandomFloat_3(_self, _min, _max);
      }, []),
      _shape,
    );
  }, ["self", "range", "shape"]),
], [
  ["randomSample"],
  ["self", "aCollection", "count"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmNvdW50IHwKCQlzZWxmLnJhbmRvbVNhbXBsZUxhcmdlUG9vbChhQ29sbGVjdGlvbiwgY291bnQpCgl9",
  sl.annotateFunction(function (_self, _aCollection, _count) {
    /* Statements */
    return _randomSampleLargePool_3(_self, _aCollection, _count);
  }, ["self", "aCollection", "count"]),
], [
  ["randomSampleLargePool"],
  ["self", "aCollection", "count"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmNvdW50IHwKCQlsZXQgYW5zd2VyID0gW107CgkJKGNvdW50ID4gYUNvbGxlY3Rpb24uc2l6ZSkuaWZUcnVlIHsKCQkJY291bnQgOj0gYUNvbGxlY3Rpb24uc2l6ZQoJCX07CgkJewoJCQljb3VudCA+IDBMCgkJfS53aGlsZVRydWUgewoJCQlsZXQgbmV4dCA9IGFDb2xsZWN0aW9uLnJhbmRvbUNob2ljZShzZWxmLCBbXSk7CgkJCWFuc3dlci5pbmNsdWRlcyhuZXh0KS5pZkZhbHNlIHsKCQkJCWFuc3dlci5hZGQhKG5leHQpOwoJCQkJY291bnQgOj0gY291bnQgLSAxTAoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aCollection, _count) {
    /* Statements */
    let _answer = [];
    _ifTrue_2(
      _greaterThanSign_2(_count, _size_1(_aCollection)),
      sl.annotateFunction(function () {
        /* Statements */
        return _count = _size_1(_aCollection);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_count, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _next = _randomChoice_3(_aCollection, _self, []);
        return _ifFalse_2(
          _includes_2(_answer, _next),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _next);
            return _count = _hyphenMinus_2(_count, 1n);
          }, []),
        );
      }, []),
    );
    return _answer;
  }, ["self", "aCollection", "count"]),
], [
  ["randomSampleSmallPool"],
  ["self", "aCollection", "count"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmNvdW50IHwKCQlsZXQgcG9vbCA9IGFDb2xsZWN0aW9uLkxpc3Q7CgkJbGV0IGFuc3dlciA9IFtdOwoJCShjb3VudCA+IGFDb2xsZWN0aW9uLnNpemUpLmlmVHJ1ZSB7CgkJCWNvdW50IDo9IGFDb2xsZWN0aW9uLnNpemUKCQl9OwoJCXsKCQkJY291bnQgPiAwTAoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IG5leHQgPSBwb29sLnJhbmRvbUNob2ljZShzZWxmLCBbXSk7CgkJCWFuc3dlci5hZGQhKG5leHQpOwoJCQlwb29sLnJlbW92ZSEobmV4dCk7CgkJCWNvdW50IDo9IGNvdW50IC0gMUwKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aCollection, _count) {
    /* Statements */
    let _pool = _List_1(_aCollection);
    let _answer = [];
    _ifTrue_2(
      _greaterThanSign_2(_count, _size_1(_aCollection)),
      sl.annotateFunction(function () {
        /* Statements */
        return _count = _size_1(_aCollection);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_count, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _next = _randomChoice_3(_pool, _self, []);
        _addInPlace_2(_answer, _next);
        _removeInPlace_2(_pool, _next);
        return _count = _hyphenMinus_2(_count, 1n);
      }, []),
    );
    return _answer;
  }, ["self", "aCollection", "count"]),
], [
  ["randomSmallInteger"],
  ["self", "range", "shape"],
  "eyA6c2VsZiA6cmFuZ2UgOnNoYXBlIHwKCQlsZXQgbWluID0gU21hbGxJbnRlZ2VyKHJhbmdlLm1pbik7CgkJbGV0IG1heCA9IFNtYWxsSW50ZWdlcihyYW5nZS5tYXgpICsgMS4wOwoJCXsKCQkJc2VsZi5uZXh0UmFuZG9tRmxvYXQobWluLCBtYXgpLmZsb29yCgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _range, _shape) {
    /* Statements */
    let _min = _SmallInteger_1(_min_1(_range));
    let _max = _plusSign_2(_SmallInteger_1(_max_1(_range)), 1.0);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _floor_1(_nextRandomFloat_3(_self, _min, _max));
      }, []),
      _shape,
    );
  }, ["self", "range", "shape"]),
], [
  ["randomSmallIntegerExcluding"],
  ["self", "range", "aFunction/1", "shape"],
  "eyA6c2VsZiA6cmFuZ2UgOmFGdW5jdGlvbi8xIDpzaGFwZSB8CgkJbGV0IG1pbiA9IFNtYWxsSW50ZWdlcihyYW5nZS5taW4pOwoJCWxldCBtYXggPSBTbWFsbEludGVnZXIocmFuZ2UubWF4KSArIDEuMDsKCQl7CgkJCWxldCB4ID0gbmlsOwoJCQl7CgkJCQl4IDo9IHNlbGYubmV4dFJhbmRvbUZsb2F0KG1pbiwgbWF4KS5mbG9vcgoJCQl9LmRvV2hpbGVUcnVlIHsKCQkJCWFGdW5jdGlvbih4KQoJCQl9OwoJCQl4CgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _range, _aFunction_1, _shape) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _range, _aFunction_1, _shape",
    ); /* Statements */
    let _min = _SmallInteger_1(_min_1(_range));
    let _max = _plusSign_2(_SmallInteger_1(_max_1(_range)), 1.0);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _x = null;
        _doWhileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _x = _floor_1(_nextRandomFloat_3(_self, _min, _max));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_x);
          }, []),
        );
        return _x;
      }, []),
      _shape,
    );
  }, ["self", "range", "aFunction/1", "shape"]),
], [
  ["randomSmallIntegerExcludingZero"],
  ["self", "range", "shape"],
  "eyA6c2VsZiA6cmFuZ2UgOnNoYXBlIHwKCQlzZWxmLnJhbmRvbVNtYWxsSW50ZWdlckV4Y2x1ZGluZyhyYW5nZSwgaXNaZXJvLzEsIHNoYXBlKQoJfQ==",
  sl.annotateFunction(function (_self, _range, _shape) {
    /* Statements */
    return _randomSmallIntegerExcluding_4(_self, _range, _isZero_1, _shape);
  }, ["self", "range", "shape"]),
], [
  ["randomSubsequence"],
  ["self", "aSequence", "aNumber"],
  "eyA6c2VsZiA6YVNlcXVlbmNlIDphTnVtYmVyIHwKCQlsZXQgYW5zd2VyID0gW107CgkJYVNlcXVlbmNlLmRvIHsgOmVhY2ggfAoJCQkoc2VsZi5uZXh0UmFuZG9tRmxvYXQgPCBhTnVtYmVyKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoZWFjaCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _aSequence, _aNumber) {
    /* Statements */
    let _answer = [];
    _do_2(
      _aSequence,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _lessThanSign_2(_nextRandomFloat_1(_self), _aNumber),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _each);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aSequence", "aNumber"]),
], [
  ["randomWeightedChoice"],
  ["self", "e", "w", "shape"],
  "eyA6c2VsZiA6ZSA6dyA6c2hhcGUgfAoJCWxldCBrID0gdy5zdW07CgkJbGV0IHggPSAoayA9IDEpLmlmIHsgdyB9IHsgdyAvIGsgfTsKCQlsZXQgbSA9IEFsaWFzTWV0aG9kKHgpOwoJCXsKCQkJZVttLm5leHRSYW5kb20oc2VsZildCgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _e, _w, _shape) {
    /* Statements */
    let _k = _sum_1(_w);
    let _x = _if_3(
      _equalsSign_2(_k, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _w;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_w, _k);
      }, []),
    );
    let _m = _AliasMethod_1(_x);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_e, _nextRandom_2(_m, _self));
      }, []),
      _shape,
    );
  }, ["self", "e", "w", "shape"]),
], [
  ["randomWeightedIndex"],
  ["self", "aSequence"],
  "eyA6c2VsZiA6YVNlcXVlbmNlIHwKCQlsZXQgciA9IHNlbGYubmV4dFJhbmRvbUZsb2F0OwoJCWxldCBzdW0gPSAwOwoJCWxldCBhbnN3ZXIgPSAxOwoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlhU2VxdWVuY2UuZG8geyA6ZWFjaCB8CgkJCQlzdW0gOj0gc3VtICsgZWFjaDsKCQkJCShzdW0gPiByKS5pZlRydWUgewoJCQkJCWFuc3dlci5yZXR1cm4KCQkJCX07CgkJCQlhbnN3ZXIgOj0gYW5zd2VyICsgMQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aSequence) {
    /* Statements */
    let _r = _nextRandomFloat_1(_self);
    let _sum = 0n;
    let _answer = 1n;
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _do_2(
        _aSequence,
        sl.annotateFunction(function (_each) {
          /* Statements */
          _sum = _plusSign_2(_sum, _each);
          _ifTrue_2(
            _greaterThanSign_2(_sum, _r),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_answer);
            }, []),
          );
          return _answer = _plusSign_2(_answer, 1n);
        }, ["each"]),
      );
      return _answer;
    }, ["return/1"]));
  }, ["self", "aSequence"]),
], [
  ["reservoirSampleAlgorithmL"],
  ["self", "s", "k"],
  "eyA6c2VsZiA6cyA6ayB8CgkJbGV0IG4gPSBzLnNpemU7CgkJbGV0IHIgPSBzLmNvcHlGcm9tVG8oMUwsIGspOwoJCWxldCB3ID0gKHNlbGYubmV4dFJhbmRvbUZsb2F0LmxvZyAvIGspLmV4cDsKCQlsZXQgaSA9IGsgKyAxTDsKCQl7CgkJCWkgPD0gbgoJCX0ud2hpbGVUcnVlIHsKCQkJaSA6PSBpICsgKHNlbGYubmV4dFJhbmRvbUZsb2F0LmxvZyAvICgxLjAgLSB3KS5sb2cpLmZsb29yICsgMUw7CgkJCShpIDw9IG4pLmlmVHJ1ZSB7CgkJCQlsZXQgaiA9IHNlbGYubmV4dFJhbmRvbVNtYWxsSW50ZWdlcigxTCwgayk7CgkJCQlyW2pdIDo9IHNbaV07CgkJCQl3IDo9IHcgKiAoc2VsZi5uZXh0UmFuZG9tRmxvYXQubG9nIC8gaykuZXhwCgkJCX0KCQl9OwoJCXIKCX0=",
  sl.annotateFunction(function (_self, _s, _k) {
    /* Statements */
    let _n = _size_1(_s);
    let _r = _copyFromTo_3(_s, 1n, _k);
    let _w = _exp_1(_solidus_2(_log_1(_nextRandomFloat_1(_self)), _k));
    let _i = _plusSign_2(_k, 1n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _i = _plusSign_2(
          _plusSign_2(
            _i,
            _floor_1(
              _solidus_2(
                _log_1(_nextRandomFloat_1(_self)),
                _log_1(_hyphenMinus_2(1.0, _w)),
              ),
            ),
          ),
          1n,
        );
        return _ifTrue_2(
          _lessThanSignEqualsSign_2(_i, _n),
          sl.annotateFunction(function () {
            /* Statements */
            let _j = _nextRandomSmallInteger_3(_self, 1n, _k);
            _putInPlace_3(_r, _j, _at_2(_s, _i));
            return _w = _asterisk_2(
              _w,
              _exp_1(_solidus_2(_log_1(_nextRandomFloat_1(_self)), _k)),
            );
          }, []),
        );
      }, []),
    );
    return _r;
  }, ["self", "s", "k"]),
]]);
_declareMethodList_3(["@Object"], "RandomNumberGenerator", [[
  ["isRandomNumberGenerator"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "RandomNumberGenerator", [[
  ["randomReal"],
  ["max", "shape"],
  "eyA6bWF4IDpzaGFwZSB8CgkJc3lzdGVtLnJhbmRvbVJlYWwoWzAsIG1heF0sIHNoYXBlKQoJfQ==",
  sl.annotateFunction(function (_max, _shape) {
    /* Statements */
    return _randomReal_3(_system, [0n, _max], _shape);
  }, ["max", "shape"]),
], [
  ["randomReal"],
  ["max"],
  "eyA6bWF4IHwKCQlzeXN0ZW0ucmFuZG9tUmVhbChbMCwgbWF4XSwgW10pCgl9",
  sl.annotateFunction(function (_max) {
    /* Statements */
    return _randomReal_3(_system, [0n, _max], []);
  }, ["max"]),
], [
  ["randomRealBipolar"],
  ["max"],
  "eyA6bWF4IHwKCQlzeXN0ZW0ucmFuZG9tUmVhbChbbWF4Lm5lZ2F0ZSwgbWF4XSwgW10pCgl9",
  sl.annotateFunction(function (_max) {
    /* Statements */
    return _randomReal_3(_system, [_negate_1(_max), _max], []);
  }, ["max"]),
], [
  ["randomSmallIntegerBipolar"],
  ["max"],
  "eyA6bWF4IHwKCQlzeXN0ZW0ucmFuZG9tU21hbGxJbnRlZ2VyKFttYXgubmVnYXRlLCBtYXhdLCBbXSkKCX0=",
  sl.annotateFunction(function (_max) {
    /* Statements */
    return _randomSmallInteger_3(_system, [_negate_1(_max), _max], []);
  }, ["max"]),
]]);

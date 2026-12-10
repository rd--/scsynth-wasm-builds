_declareTrait_2("@ArithmeticProgression", "ArithmeticProgression");
_declareMethodList_3(["@ArithmeticProgression"], "ArithmeticProgression", [[
  ["List", "arithmeticProgressionToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGlkZW50aXR5LzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _identity_1);
  }, ["self"]),
], [
  ["adaptToCollectionAndApply"],
  ["self", "aCollection", "aFunction/2"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmFGdW5jdGlvbi8yIHwKCQlhRnVuY3Rpb24oYUNvbGxlY3Rpb24sIExpc3Qoc2VsZikpCgl9",
  sl.annotateFunction(function (_self, _aCollection, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aCollection, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_aCollection, _List_1(_self));
  }, ["self", "aCollection", "aFunction/2"]),
], [
  ["adaptToNumberAndApply"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKGFOdW1iZXIsIGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_aNumber, _each);
      }, ["each"]),
    );
  }, ["self", "aNumber", "aFunction/2"]),
], [
  ["approximateProduct"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLnN0YXJ0OwoJCWxldCBkID0gc2VsZi5zdGVwOwoJCWxldCBuID0gc2VsZi5zaXplOwoJCShkID0gMUwpLmlmIHsKCQkJKGEgKyBuKS5nYW1tYSAvIGEuZ2FtbWEKCQl9IHsKCQkJbGV0IG0gPSBhIC8gZDsKCQkJKGQgXiBuKSAqICgobSArIG4pLmdhbW1hIC8gbS5nYW1tYSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _start_1(_self);
    let _d = _step_1(_self);
    let _n = _size_1(_self);
    return _if_3(
      _equalsSign_2(_d, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_gamma_1(_plusSign_2(_a, _n)), _gamma_1(_a));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _solidus_2(_a, _d);
        return _asterisk_2(
          _circumflexAccent_2(_d, _n),
          _solidus_2(_gamma_1(_plusSign_2(_m, _n)), _gamma_1(_m)),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCWxldCBpbnRlZ2VySW5kZXggPSBJbnRlZ2VyKGluZGV4KTsKCQlzZWxmLmluY2x1ZGVzSW5kZXgoaW5kZXgpLmlmIHsKCQkJc2VsZi5zdGFydCArIChzZWxmLnN0ZXAgKiAoaW50ZWdlckluZGV4IC0gMUwpKQoJCX0gewoJCQlpZkFic2VudCgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    ); /* Statements */
    let _integerIndex = _Integer_1(_index);
    return _if_3(
      _includesIndex_2(_self, _index),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _start_1(_self),
          _asterisk_2(_step_1(_self), _hyphenMinus_2(_integerIndex, 1n)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifAbsent_0();
      }, []),
    );
  }, ["self", "index", "ifAbsent/0"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCByZXN1bHQgPSBMaXN0KHNlbGYuc2l6ZSwgbmlsKTsKCQlsZXQgaW5kZXggPSAxTDsKCQlzZWxmLmRvIHsgOm5leHRWYWx1ZSB8CgkJCXJlc3VsdFtpbmRleF0gOj0gYUZ1bmN0aW9uKG5leHRWYWx1ZSk7CgkJCWluZGV4IDo9IGluZGV4ICsgMUwKCQl9OwoJCXJlc3VsdAoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _result = _List_2(_size_1(_self), null);
    let _index = 1n;
    _do_2(
      _self,
      sl.annotateFunction(function (_nextValue) {
        /* Statements */
        _putInPlace_3(_result, _index, _aFunction_1(_nextValue));
        return _index = _plusSign_2(_index, 1n);
      }, ["nextValue"]),
    );
    return _result;
  }, ["self", "aFunction/1"]),
], [
  ["copyFromTo"],
  ["self", "startIndex", "endIndex"],
  "eyA6c2VsZiA6c3RhcnRJbmRleCA6ZW5kSW5kZXggfAoJCSgKCQkJc3RhcnRJbmRleCA9IDFMICYgewoJCQkJZW5kSW5kZXggPSBzZWxmLnNpemUKCQkJfQoJCSkuaWYgewoJCQlzZWxmCgkJfSB7CgkJCShzdGFydEluZGV4ID4gZW5kSW5kZXgpLmlmIHsKCQkJCTFMLnRvKDBMKQoJCQl9IHsKCQkJCXNlbGZbc3RhcnRJbmRleF0udG9CeShzZWxmW2VuZEluZGV4XSwgc2VsZi5zdGVwKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _startIndex, _endIndex) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _equalsSign_2(_startIndex, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_endIndex, _size_1(_self));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_startIndex, _endIndex),
          sl.annotateFunction(function () {
            /* Statements */
            return _to_2(1n, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _toBy_3(
              _at_2(_self, _startIndex),
              _at_2(_self, _endIndex),
              _step_1(_self),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "startIndex", "endIndex"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBuZXh0VmFsdWUgPSBzZWxmLnN0YXJ0OwoJCWxldCBjb3VudCA9IHNlbGYuc2l6ZTsKCQlsZXQgc3RlcFNpemUgPSBzZWxmLnN0ZXA7CgkJewoJCQljb3VudCA+IDFMCgkJfS53aGlsZVRydWUgewoJCQlhRnVuY3Rpb24obmV4dFZhbHVlKTsKCQkJbmV4dFZhbHVlIDo9IG5leHRWYWx1ZSArIHN0ZXBTaXplOwoJCQljb3VudCA6PSBjb3VudCAtIDFMCgkJfTsKCQkoY291bnQgPiAwTCkuaWZUcnVlIHsKCQkJYUZ1bmN0aW9uKHNlbGYuZW5kKQoJCX07CgkJbmlsCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _nextValue = _start_1(_self);
    let _count = _size_1(_self);
    let _stepSize = _step_1(_self);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_count, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aFunction_1(_nextValue);
        _nextValue = _plusSign_2(_nextValue, _stepSize);
        return _count = _hyphenMinus_2(_count, 1n);
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_count, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_1(_end_1(_self));
      }, []),
    );
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["emptyError"],
  ["self", "methodName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSB8CgkJc2VsZi5lcnJvcignQEFyaXRobWV0aWNQcm9ncmVzc2lvbj4+ZW1wdHlFcnJvcicsIFttZXRob2ROYW1lXSkKCX0=",
  sl.annotateFunction(function (_self, _methodName) {
    /* Statements */
    return _error_3(_self, "@ArithmeticProgression>>emptyError", [_methodName]);
  }, ["self", "methodName"]),
], [
  ["end"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGFydCArIChzZWxmLnNpemUgLSAxTCAqIHNlbGYuc3RlcCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _start_1(_self),
      _asterisk_2(_hyphenMinus_2(_size_1(_self), 1n), _step_1(_self)),
    );
  }, ["self"]),
], [
  ["increment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGVwCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _step_1(_self);
  }, ["self"]),
], [
  ["indexOf"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJbGV0IGkgPSAoYU51bWJlciAtIHNlbGYuc3RhcnQpIC8gc2VsZi5zdGVwICsgMUw7CgkJc2VsZi5pbmNsdWRlc0luZGV4KGkpLmlmIHsKCQkJaQoJCX0gewoJCQkwTAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    let _i = _plusSign_2(
      _solidus_2(_hyphenMinus_2(_aNumber, _start_1(_self)), _step_1(_self)),
      1n,
    );
    return _if_3(
      _includesIndex_2(_self, _i),
      sl.annotateFunction(function () {
        /* Statements */
        return _i;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["isArithmeticProgression"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihzZWxmLnN0ZXAsIGFOdW1iZXIpCgl9",
  sl.annotateFunction(function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_step_1(_self), _aNumber);
  }, ["self", "aNumber", "aFunction/2"]),
], [
  ["isArithmeticProgression"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID0gMEwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_size_1(_self), 0n);
  }, ["self"]),
], [
  ["isIntegerArithmeticSeries"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGFydC5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYuc3RlcC5pc0ludGVnZXJWYWx1ZWROdW1iZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_start_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _isIntegerValuedNumber_1(_step_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["isMatrix"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
], [
  ["isNormal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5Lm5vdCAmIHsKCQkJc2VsZi5zdGFydCA8PSBzZWxmLmVuZAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isEmpty_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_start_1(_self), _end_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["isRegularlySpaced"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isVector"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["last"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pZkVtcHR5IHsKCQkJc2VsZi5lbXB0eUVycm9yKCdAQXJpdGhtZXRpY1Byb2dyZXNzaW9uPj5sYXN0JykKCQl9IHsKCQkJc2VsZi5lbmQKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifEmpty_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyError_2(_self, "@ArithmeticProgression>>last");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _end_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["maximum", "max"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pZkVtcHR5IHsKCQkJc2VsZi5lbXB0eUVycm9yKCdAQXJpdGhtZXRpY1Byb2dyZXNzaW9uPj5tYXgnKQoJCX07CgkJc2VsZi5zdGFydC5tYXgoc2VsZi5lbmQpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifEmpty_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyError_2(_self, "@ArithmeticProgression>>max");
      }, []),
    );
    return _max_2(_start_1(_self), _end_1(_self));
  }, ["self"]),
], [
  ["minimum", "min"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pZkVtcHR5IHsKCQkJc2VsZi5lbXB0eUVycm9yKCdAQXJpdGhtZXRpY1Byb2dyZXNzaW9uPj5taW4nKQoJCX07CgkJbWluKHNlbGYuc3RhcnQsIHNlbGYuZW5kKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifEmpty_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyError_2(_self, "@ArithmeticProgression>>min");
      }, []),
    );
    return _min_2(_start_1(_self), _end_1(_self));
  }, ["self"]),
], [
  ["reverseDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBuZXh0VmFsdWUgPSBzZWxmLmVuZDsKCQlsZXQgY291bnQgPSBzZWxmLnNpemU7CgkJbGV0IHN0ZXBTaXplID0gc2VsZi5zdGVwLm5lZ2F0ZTsKCQl7CgkJCWNvdW50ID4gMUwKCQl9LndoaWxlVHJ1ZSB7CgkJCWFGdW5jdGlvbihuZXh0VmFsdWUpOwoJCQluZXh0VmFsdWUgOj0gbmV4dFZhbHVlICsgc3RlcFNpemU7CgkJCWNvdW50IDo9IGNvdW50IC0gMUwKCQl9OwoJCShjb3VudCA+IDBMKS5pZlRydWUgewoJCQlhRnVuY3Rpb24oc2VsZi5zdGFydCkKCQl9OwoJCW5pbAoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _nextValue = _end_1(_self);
    let _count = _size_1(_self);
    let _stepSize = _negate_1(_step_1(_self));
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_count, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aFunction_1(_nextValue);
        _nextValue = _plusSign_2(_nextValue, _stepSize);
        return _count = _hyphenMinus_2(_count, 1n);
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_count, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_1(_start_1(_self));
      }, []),
    );
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BBcml0aG1ldGljUHJvZ3Jlc3Npb24+PnNpemUnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@ArithmeticProgression>>size");
  }, ["self"]),
], [
  ["start"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BBcml0aG1ldGljUHJvZ3Jlc3Npb24+PnN0YXJ0JykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@ArithmeticProgression>>start");
  }, ["self"]),
], [
  ["step"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BBcml0aG1ldGljUHJvZ3Jlc3Npb24+PnN0ZXAnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@ArithmeticProgression>>step");
  }, ["self"]),
], [
  ["sum"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJbGV0IHogPSBrICogKChrIC0gMUwpICogc2VsZi5zdGVwICsgKHNlbGYuc3RhcnQgKiAyTCkpIC8gMkw7CgkJc2VsZi5pc0ludGVnZXJBcml0aG1ldGljU2VyaWVzLmlmIHsKCQkJSW50ZWdlcih6KQoJCX0gewoJCQl6CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _size_1(_self);
    let _z = _solidus_2(
      _asterisk_2(
        _k,
        _plusSign_2(
          _asterisk_2(_hyphenMinus_2(_k, 1n), _step_1(_self)),
          _asterisk_2(_start_1(_self), 2n),
        ),
      ),
      2n,
    );
    return _if_3(
      _isIntegerArithmeticSeries_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_z);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _z;
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuc3RlcCAqIChpbmRleCAtIDFMKSArIHNlbGYuc3RhcnQKCX0=",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(_step_1(_self), _hyphenMinus_2(_index, 1n)),
      _start_1(_self),
    );
  }, ["self", "index"]),
], [
  ["withIndexDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBuZXh0VmFsdWUgPSBzZWxmLnN0YXJ0OwoJCWxldCBuZXh0SW5kZXggPSAxTDsKCQlsZXQgZW5kSW5kZXggPSBzZWxmLnNpemU7CgkJbGV0IHN0ZXBTaXplID0gc2VsZi5zdGVwOwoJCXsKCQkJbmV4dEluZGV4IDwgZW5kSW5kZXgKCQl9LndoaWxlVHJ1ZSB7CgkJCWFGdW5jdGlvbihuZXh0VmFsdWUsIG5leHRJbmRleCk7CgkJCW5leHRWYWx1ZSA6PSBuZXh0VmFsdWUgKyBzdGVwU2l6ZTsKCQkJbmV4dEluZGV4IDo9IG5leHRJbmRleCArIDFMCgkJfTsKCQlhRnVuY3Rpb24oc2VsZi5lbmQsIGVuZEluZGV4KTsKCQluaWwKCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _nextValue = _start_1(_self);
    let _nextIndex = 1n;
    let _endIndex = _size_1(_self);
    let _stepSize = _step_1(_self);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_nextIndex, _endIndex);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aFunction_2(_nextValue, _nextIndex);
        _nextValue = _plusSign_2(_nextValue, _stepSize);
        return _nextIndex = _plusSign_2(_nextIndex, 1n);
      }, []),
    );
    _aFunction_2(_end_1(_self), _endIndex);
    return null;
  }, ["self", "aFunction/2"]),
]]);

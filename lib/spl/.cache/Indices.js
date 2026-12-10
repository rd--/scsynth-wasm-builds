_declareTrait_2("@Indices", "Indices");
_declareMethodList_3(["@Indices"], "Indices", [[
  ["assertIsOfSize"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmFzc2VydCgnaXNPZlNpemUnKSB7CgkJCXNlbGYuc2l6ZSA9IGFuSW50ZWdlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _assert_3(
      _self,
      "isOfSize",
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_size_1(_self), _anInteger);
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["assertIsValidIndex"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuaW5jbHVkZXNJbmRleChpbmRleCkuaWYgewoJCQlpbmRleAoJCX0gewoJCQlzZWxmLmVycm9ySW52YWxpZEluZGV4KCdhc3NlcnRJc1ZhbGlkSW5kZXgnLCBpbmRleCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _if_3(
      _includesIndex_2(_self, _index),
      sl.annotateFunction(function () {
        /* Statements */
        return _index;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _errorInvalidIndex_3(_self, "assertIsValidIndex", _index);
      }, []),
    );
  }, ["self", "index"]),
], [
  ["atAllPutInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJcHV0IShzZWxmLCBpbmRleCwgYW5PYmplY3QpCgkJfTsKCQlhbk9iamVjdAoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    _indicesDo_2(
      _self,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _putInPlace_3(_self, _index, _anObject);
      }, ["index"]),
    );
    return _anObject;
  }, ["self", "anObject"]),
], [
  ["deepIndices"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLmRlZXBJbmRpY2VzU3RhcnRpbmdBdERvKFtdKSB7IDplYWNoIDppbmRleCB8CgkJCWFGdW5jdGlvbihlYWNoKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoaW5kZXgpCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = [];
    _deepIndicesStartingAtDo_3(
      _self,
      [],
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _ifTrue_2(
          _aFunction_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _index);
          }, []),
        );
      }, ["each", "index"]),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["deepIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWVwSW5kaWNlcyh0cnVlLmNvbnN0YW50KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _deepIndices_2(_self, _constant_1(true));
  }, ["self"]),
], [
  ["deepIndicesOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLndpdGhEZWVwSW5kZXhEbyB7IDplYWNoIDppbmRleCB8CgkJCShlYWNoID0gYW5PYmplY3QpLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShpbmRleCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    let _answer = [];
    _withDeepIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_each, _anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _index);
          }, []),
        );
      }, ["each", "index"]),
    );
    return _answer;
  }, ["self", "anObject"]),
], [
  ["deepIndicesStartingAtDo"],
  ["self", "startIndex", "aFunction/2"],
  "eyA6c2VsZiA6c3RhcnRJbmRleCA6YUZ1bmN0aW9uLzIgfAoJCWxldCB0eXBlID0gc2VsZi50eXBlTmFtZTsKCQlzZWxmLndpdGhJbmRleERvIHsgOmVhY2ggOmluZGV4IHwKCQkJbGV0IGhlcmUgPSBzdGFydEluZGV4ICsrIFtpbmRleF07CgkJCShlYWNoLnR5cGVOYW1lID0gdHlwZSkuaWYgewoJCQkJZWFjaC5kZWVwSW5kaWNlc1N0YXJ0aW5nQXREbyhoZXJlLCBhRnVuY3Rpb24vMikKCQkJfSB7CgkJCQlhRnVuY3Rpb24oZWFjaCwgaGVyZSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _startIndex, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _startIndex, _aFunction_2",
    ); /* Statements */
    let _type = _typeName_1(_self);
    return _withIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        let _here = _plusSignPlusSign_2(_startIndex, [_index]);
        return _if_3(
          _equalsSign_2(_typeName_1(_each), _type),
          sl.annotateFunction(function () {
            /* Statements */
            return _deepIndicesStartingAtDo_3(_each, _here, _aFunction_2);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_2(_each, _here);
          }, []),
        );
      }, ["each", "index"]),
    );
  }, ["self", "startIndex", "aFunction/2"]),
], [
  ["errorInvalidIndex"],
  ["self", "message", "index"],
  "eyA6c2VsZiA6bWVzc2FnZSA6aW5kZXggfAoJCXNlbGYuZXJyb3IoCgkJCSdJbnZhbGlkSW5kZXg6ICUsIGk9JTolLCBuPSUnLmZvcm1hdCgKCQkJCVttZXNzYWdlLCBpbmRleCwgaW5kZXgudHlwZU5hbWUsIHNlbGYuc2l6ZV0KCQkJKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _message, _index) {
    /* Statements */
    return _error_2(
      _self,
      _format_2("InvalidIndex: %, i=%:%, n=%", [
        _message,
        _index,
        _typeName_1(_index),
        _size_1(_self),
      ]),
    );
  }, ["self", "message", "index"]),
], [
  ["includesIndex"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5kaWNlcy5pbmNsdWRlcyhhbk9iamVjdCkKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _includes_2(_indices_1(_self), _anObject);
  }, ["self", "anObject"]),
], [
  ["includesIndices"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuaW5kaWNlcy5pbmNsdWRlc0FsbChhQ29sbGVjdGlvbikKCX0=",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _includesAll_2(_indices_1(_self), _aCollection);
  }, ["self", "aCollection"]),
], [
  ["indexOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5kZXhPZklmQWJzZW50KGFuT2JqZWN0KSB7CgkJCXNlbGYuZXJyb3IoJ2luZGV4T2Y6IG5vIHN1Y2ggZWxlbWVudCcsIFthbk9iamVjdF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _indexOfIfAbsent_3(
      _self,
      _anObject,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "indexOf: no such element", [_anObject]);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["indexOfIfAbsent"],
  ["self", "anObject", "aFunction/0"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8wIHwKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJc2VsZi5pbmRpY2VzRG8geyA6aW5kZXggfAoJCQkJKHNlbGZbaW5kZXhdID0gYW5PYmplY3QpLmlmVHJ1ZSB7CgkJCQkJaW5kZXgucmV0dXJuCgkJCQl9CgkJCX07CgkJCWFGdW5jdGlvbigpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _anObject, _aFunction_0",
    ); /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _indicesDo_2(
        _self,
        sl.annotateFunction(function (_index) {
          /* Statements */
          return _ifTrue_2(
            _equalsSign_2(_at_2(_self, _index), _anObject),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_index);
            }, []),
          );
        }, ["index"]),
      );
      return _aFunction_0();
    }, ["return/1"]));
  }, ["self", "anObject", "aFunction/0"]),
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BJbmRpY2VzPj5pbmRpY2VzJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Indices>>indices");
  }, ["self"]),
], [
  ["indices"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLndpdGhJbmRleERvIHsgOmVhY2ggOmluZGV4IHwKCQkJYUZ1bmN0aW9uKGVhY2gpLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShpbmRleCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = [];
    _withIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _ifTrue_2(
          _aFunction_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _index);
          }, []),
        );
      }, ["each", "index"]),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["indicesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaW5kaWNlcy5kbyhhRnVuY3Rpb24vMSk7CgkJbmlsCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    _do_2(_indices_1(_self), _aFunction_1);
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["indicesOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5kaWNlcyB7IDplYWNoIHwKCQkJZWFjaCA9IGFuT2JqZWN0CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _indices_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_each, _anObject);
      }, ["each"]),
    );
  }, ["self", "anObject"]),
], [
  ["indicesSorted"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYuaW5kaWNlczsKCQlhbnN3ZXIuc29ydDsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _indices_1(_self);
    _sort_1(_answer);
    return _answer;
  }, ["self"]),
], [
  ["isIndexable"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["positionIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IE1hcCgpOwoJCXNlbGYud2l0aEluZGV4RG8geyA6ZWFjaCA6aW5kZXggfAoJCQlhbnN3ZXIuaW5jbHVkZXNLZXkoZWFjaCkuaWYgewoJCQkJYW5zd2VyLmF0KGVhY2gpLmFkZCEoaW5kZXgpCgkJCX0gewoJCQkJYW5zd2VyLnB1dCEoZWFjaCwgW2luZGV4XSkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _Map_0();
    _withIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _if_3(
          _includesKey_2(_answer, _each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_at_2(_answer, _each), _index);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _putInPlace_3(_answer, _each, [_index]);
          }, []),
        );
      }, ["each", "index"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["positionSmallest"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSBzZWxmLm1pbjsKCQlzZWxmLmluZGljZXNPZih4KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _min_1(_self);
    return _indicesOf_2(_self, _x);
  }, ["self"]),
], [
  ["positionSmallest"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IHggPSBzZWxmLnNvcnQ7CgkJMS50byhuKS5jb2xsZWN0IHsgOnkgfAoJCQlzZWxmLmluZGljZXNPZih4W3ldKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _x = _sort_1(_self);
    return _collect_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_y) {
        /* Statements */
        return _indicesOf_2(_self, _at_2(_x, _y));
      }, ["y"]),
    );
  }, ["self", "n"]),
], [
  ["withDeepIndexDo"],
  ["self", "elementAndIndexFunction/2"],
  "eyA6c2VsZiA6ZWxlbWVudEFuZEluZGV4RnVuY3Rpb24vMiB8CgkJc2VsZi5kZWVwSW5kaWNlcy5kbyB7IDppbmRleCB8CgkJCWVsZW1lbnRBbmRJbmRleEZ1bmN0aW9uKHNlbGYuYXRQYXRoKGluZGV4KSwgaW5kZXgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _elementAndIndexFunction_2) {
    sl.splArityCheck(
      _elementAndIndexFunction_2,
      2,
      "Function definition: _self, _elementAndIndexFunction_2",
    ); /* Statements */
    return _do_2(
      _deepIndices_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _elementAndIndexFunction_2(_atPath_2(_self, _index), _index);
      }, ["index"]),
    );
  }, ["self", "elementAndIndexFunction/2"]),
], [
  ["withIndexDo"],
  ["self", "elementAndIndexFunction/2"],
  "eyA6c2VsZiA6ZWxlbWVudEFuZEluZGV4RnVuY3Rpb24vMiB8CgkJc2VsZi5pbmRpY2VzRG8geyA6aW5kZXggfAoJCQllbGVtZW50QW5kSW5kZXhGdW5jdGlvbihzZWxmW2luZGV4XSwgaW5kZXgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _elementAndIndexFunction_2) {
    sl.splArityCheck(
      _elementAndIndexFunction_2,
      2,
      "Function definition: _self, _elementAndIndexFunction_2",
    ); /* Statements */
    return _indicesDo_2(
      _self,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _elementAndIndexFunction_2(_at_2(_self, _index), _index);
      }, ["index"]),
    );
  }, ["self", "elementAndIndexFunction/2"]),
]]);
_declareMethodList_3(["@Object"], "Indices", [[
  ["isIndexable"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
]]);

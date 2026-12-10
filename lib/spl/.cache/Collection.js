_declareTrait_2("@Collection", "Collection");
_declareMethodList_3(["@Collection"], "Collection", [[
  ["abbreviatedPrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJyUgKHNpemU6ICUpJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYudHlwZU5hbWUud2l0aEluZGVmaW5pdGVBcnRpY2xlLAoJCQkJc2VsZi5zaXplLmNvbmNpc2VQcmludFN0cmluZwoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("% (size: %)", [
      _withIndefiniteArticle_1(_typeName_1(_self)),
      _concisePrintString_1(_size_1(_self)),
    ]);
  }, ["self"]),
], [
  ["adaptToIntegerAndApply", "adaptToNumberAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKG9wZXJhbmQsIGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_operand, _each);
      }, ["each"]),
    );
  }, ["self", "operand", "aFunction/2"]),
], [
  ["allEqual", "equalsSign"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxFcXVhbEJ5KGlzRXF1YWwvMikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allEqualBy_2(_self, _isEqual_2);
  }, ["self"]),
], [
  ["allEqualBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCXRydWUKCQl9IHsKCQkJbGV0IGl0ZW0gPSBzZWxmLmFueU9uZTsKCQkJc2VsZi5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQkJYUZ1bmN0aW9uKGVhY2gsIGl0ZW0pCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return true;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _item = _anyOne_1(_self);
        return _allSatisfy_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _aFunction_2(_each, _item);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self", "aFunction/2"]),
], [
  ["allEqualTo"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYWxsU2F0aXNmeSB7IDplYWNoIHwKCQkJZWFjaCA9IGFuT2JqZWN0CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _allSatisfy_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_each, _anObject);
      }, ["each"]),
    );
  }, ["self", "anObject"]),
], [
  ["any"],
  ["self", "numberOfElements"],
  "eyA6c2VsZiA6bnVtYmVyT2ZFbGVtZW50cyB8CgkJc2VsZi5hbnlBcyhudW1iZXJPZkVsZW1lbnRzLCBzZWxmLnNwZWNpZXMpCgl9",
  sl.annotateFunction(function (_self, _numberOfElements) {
    /* Statements */
    return _anyAs_3(_self, _numberOfElements, _species_1(_self));
  }, ["self", "numberOfElements"]),
], [
  ["anyAs"],
  ["self", "numberOfElements", "aFunction/1"],
  "eyA6c2VsZiA6bnVtYmVyT2ZFbGVtZW50cyA6YUZ1bmN0aW9uLzEgfAoJCWxldCBpbmRleCA9IDA7CgkJbGV0IHJlc3VsdCA9IGFGdW5jdGlvbihudW1iZXJPZkVsZW1lbnRzKTsKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJcmVzdWx0LmZpbGxGcm9tV2l0aCEoc2VsZikgeyA6ZWFjaCB8CgkJCQlpbmRleCA6PSBpbmRleCArIDE7CgkJCQkoaW5kZXggPiBudW1iZXJPZkVsZW1lbnRzKS5pZiB7CgkJCQkJcmVzdWx0LnJldHVybgoJCQkJfSB7CgkJCQkJZWFjaAoJCQkJfQoJCQl9OwoJCQkoaW5kZXggPSBudW1iZXJPZkVsZW1lbnRzKS5pZkZhbHNlIHsKCQkJCXNlbGYuZXJyb3IoJ2FueTogTm90IGVub3VnaCBlbGVtZW50cyBpbiBjb2xsZWN0aW9uJykKCQkJfTsKCQkJcmVzdWx0CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _numberOfElements, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _numberOfElements, _aFunction_1",
    ); /* Statements */
    let _index = 0n;
    let _result = _aFunction_1(_numberOfElements);
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _fillFromWithInPlace_3(
        _result,
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          _index = _plusSign_2(_index, 1n);
          return _if_3(
            _greaterThanSign_2(_index, _numberOfElements),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_result);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _each;
            }, []),
          );
        }, ["each"]),
      );
      _ifFalse_2(
        _equalsSign_2(_index, _numberOfElements),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_self, "any: Not enough elements in collection");
        }, []),
      );
      return _result;
    }, ["return/1"]));
  }, ["self", "numberOfElements", "aFunction/1"]),
], [
  ["assertIsCollection"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["atLevelCollect"],
  ["self", "level", "aFunction/1"],
  "eyA6c2VsZiA6bGV2ZWwgOmFGdW5jdGlvbi8xIHwKCQlsZXQgbGV2ZWxQcmVkaWNhdGUvMSA9IGxldmVsLmlzQ29sbGVjdGlvbi5pZiB7CgkJCXsgOmVhY2ggfCBsZXZlbC5pbmNsdWRlcyhlYWNoKSB9CgkJfSB7CgkJCXsgOmVhY2ggfCBlYWNoID0gbGV2ZWwgfQoJCX07CgkJc2VsZi53aXRoTGV2ZWxDb2xsZWN0IHsgOmVhY2ggOnRoaXNMZXZlbCB8CgkJCWxldmVsUHJlZGljYXRlKHRoaXNMZXZlbCkuaWYgewoJCQkJYUZ1bmN0aW9uKGVhY2gpCgkJCX0gewoJCQkJZWFjaAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _level, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _level, _aFunction_1",
    ); /* Statements */
    let _levelPredicate_1 = _if_3(
      _isCollection_1(_level),
      sl.annotateFunction(function () {
        /* Statements */
        return sl.annotateFunction(function (_each) {
          /* Statements */
          return _includes_2(_level, _each);
        }, ["each"]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return sl.annotateFunction(function (_each) {
          /* Statements */
          return _equalsSign_2(_each, _level);
        }, ["each"]);
      }, []),
    );
    sl.splArityCheck(_levelPredicate_1, 1, "Initializer: _levelPredicate_1");
    return _withLevelCollect_2(
      _self,
      sl.annotateFunction(function (_each, _thisLevel) {
        /* Statements */
        return _if_3(
          _levelPredicate_1(_thisLevel),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_each);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _each;
          }, []),
        );
      }, ["each", "thisLevel"]),
    );
  }, ["self", "level", "aFunction/1"]),
], [
  ["capacity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_self);
  }, ["self"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShhRnVuY3Rpb24oZWFjaCkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = _new_1(_self);
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _aFunction_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["collectCatenate"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkQWxsIShhRnVuY3Rpb24oZWFjaCkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = _new_1(_self);
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addAllInPlace_2(_answer, _aFunction_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["collectIntoInPlace"],
  ["self", "aFunction/1", "aCollection"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmFDb2xsZWN0aW9uIHwKCQlhQ29sbGVjdGlvbi5maWxsRnJvbVdpdGghKHNlbGYsIGFGdW5jdGlvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1, _aCollection) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _aCollection",
    ); /* Statements */
    return _fillFromWithInPlace_3(_aCollection, _self, _aFunction_1);
  }, ["self", "aFunction/1", "aCollection"]),
], [
  ["collectThenDo"],
  ["self", "collectFunction/1", "doFunction/1"],
  "eyA6c2VsZiA6Y29sbGVjdEZ1bmN0aW9uLzEgOmRvRnVuY3Rpb24vMSB8CgkJbGV0IGFuc3dlciA9IHNlbGYuY29sbGVjdChjb2xsZWN0RnVuY3Rpb24vMSk7CgkJYW5zd2VyLmRvKGRvRnVuY3Rpb24vMSk7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _collectFunction_1, _doFunction_1) {
    sl.splArityCheck(
      _collectFunction_1,
      1,
      "Function definition: _self, _collectFunction_1, _doFunction_1",
    );
    sl.splArityCheck(
      _doFunction_1,
      1,
      "Function definition: _self, _collectFunction_1, _doFunction_1",
    ); /* Statements */
    let _answer = _collect_2(_self, _collectFunction_1);
    _do_2(_answer, _doFunction_1);
    return _answer;
  }, ["self", "collectFunction/1", "doFunction/1"]),
], [
  ["collectThenSelect"],
  ["self", "collectFunction/1", "selectFunction/1"],
  "eyA6c2VsZiA6Y29sbGVjdEZ1bmN0aW9uLzEgOnNlbGVjdEZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlsZXQgaXRlbSA9IGNvbGxlY3RGdW5jdGlvbihlYWNoKTsKCQkJc2VsZWN0RnVuY3Rpb24oaXRlbSkuaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKGl0ZW0pCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _collectFunction_1, _selectFunction_1) {
    sl.splArityCheck(
      _collectFunction_1,
      1,
      "Function definition: _self, _collectFunction_1, _selectFunction_1",
    );
    sl.splArityCheck(
      _selectFunction_1,
      1,
      "Function definition: _self, _collectFunction_1, _selectFunction_1",
    ); /* Statements */
    let _answer = _new_1(_self);
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _item = _collectFunction_1(_each);
        return _ifTrue_2(
          _selectFunction_1(_item),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _item);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "collectFunction/1", "selectFunction/1"]),
], [
  ["complement"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhQ29sbGVjdGlvbi5pbmNsdWRlcyhlYWNoKS5pZkZhbHNlIHsKCQkJCWFuc3dlci5hZGQhKGVhY2gpCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    let _answer = _new_1(_self);
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifFalse_2(
          _includes_2(_aCollection, _each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _each);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aCollection"]),
], [
  ["copyList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5MaXN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_self);
  }, ["self"]),
], [
  ["copyWithout"],
  ["self", "oldElement"],
  "eyA6c2VsZiA6b2xkRWxlbWVudCB8CgkJc2VsZi5yZWplY3QgeyA6ZWFjaCB8CgkJCWVhY2ggPSBvbGRFbGVtZW50CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _oldElement) {
    /* Statements */
    return _reject_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_each, _oldElement);
      }, ["each"]),
    );
  }, ["self", "oldElement"]),
], [
  ["copyWithoutAll"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYucmVqZWN0IHsgOmVhY2ggfAoJCQlhQ29sbGVjdGlvbi5pbmNsdWRlcyhlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _reject_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includes_2(_aCollection, _each);
      }, ["each"]),
    );
  }, ["self", "aCollection"]),
], [
  ["copyWithoutIdenticalElements"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNlZW4gPSBTZXQoW10sID09KTsKCQlzZWxmLnNlbGVjdCB7IDplYWNoIHwKCQkJc2Vlbi5pbmNsdWRlcyhlYWNoKS5pZiB7CgkJCQlmYWxzZQoJCQl9IHsKCQkJCXNlZW4udW5jaGVja2VkSW5jbHVkZSEoZWFjaCk7CgkJCQl0cnVlCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _seen = _Set_2([], _equalsSignEqualsSign_2);
    return _select_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _includes_2(_seen, _each),
          sl.annotateFunction(function () {
            /* Statements */
            return false;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _uncheckedIncludeInPlace_2(_seen, _each);
            return true;
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["countsBy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZ3JvdXBCeShhRnVuY3Rpb24vMSkuY29sbGVjdChzaXplLzEpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _collect_2(_groupBy_2(_self, _aFunction_1), _size_1);
  }, ["self", "aFunction/1"]),
], [
  ["cubeRoot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGN1YmVSb290LzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cubeRoot_1);
  }, ["self"]),
], [
  ["deepCollect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCB0eXBlID0gc2VsZi50eXBlTmFtZTsKCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCShlYWNoLnR5cGVOYW1lID0gdHlwZSkuaWYgewoJCQkJZWFjaC5kZWVwQ29sbGVjdChhRnVuY3Rpb24vMSkKCQkJfSB7CgkJCQlhRnVuY3Rpb24oZWFjaCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _type = _typeName_1(_self);
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_typeName_1(_each), _type),
          sl.annotateFunction(function () {
            /* Statements */
            return _deepCollect_2(_each, _aFunction_1);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_each);
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["deleteDuplicates"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQljb21wYXJhdG9yLzIuaXNTdGFuZGFyZENvbXBhcmF0b3IuaWYgewoJCQlzZWxmLm51Yihjb21wYXJhdG9yLzIpCgkJfSB7CgkJCWxldCBzZWVuID0gW107CgkJCXNlbGYuc2VsZWN0IHsgOmVhY2ggfAoJCQkJc2Vlbi5pbmNsdWRlc0J5KGVhY2gsIGNvbXBhcmF0b3IvMikuaWYgewoJCQkJCWZhbHNlCgkJCQl9IHsKCQkJCQlzZWVuLmFkZCEoZWFjaCk7CgkJCQkJdHJ1ZQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    ); /* Statements */
    return _if_3(
      _isStandardComparator_1(_comparator_2),
      sl.annotateFunction(function () {
        /* Statements */
        return _nub_2(_self, _comparator_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _seen = [];
        return _select_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _if_3(
              _includesBy_3(_seen, _each, _comparator_2),
              sl.annotateFunction(function () {
                /* Statements */
                return false;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(_seen, _each);
                return true;
              }, []),
            );
          }, ["each"]),
        );
      }, []),
    );
  }, ["self", "comparator/2"]),
], [
  ["deleteDuplicates", "nub"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWxldGVEdXBsaWNhdGVzKD0pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _deleteDuplicates_2(_self, _equalsSign_2);
  }, ["self"]),
], [
  ["depth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJMgoJCX0gewoJCQkxICsgc2VsZi5jb2xsZWN0KGRlcHRoLzEpLm1heAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 2n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(1n, _max_1(_collect_2(_self, _depth_1)));
      }, []),
    );
  }, ["self"]),
], [
  ["difference"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYucmVqZWN0IHsgOmVhY2ggfAoJCQlhQ29sbGVjdGlvbi5pbmNsdWRlcyhlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _reject_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includes_2(_aCollection, _each);
      }, ["each"]),
    );
  }, ["self", "aCollection"]),
], [
  ["differenceAll"],
  ["self", "aCollection", "aFunction/2"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmFGdW5jdGlvbi8yIHwKCQlzZWxmLnJlamVjdCB7IDplYWNoIHwKCQkJYUNvbGxlY3Rpb24uYW55U2F0aXNmeSB7IDpzdWJDb2xsZWN0aW9uIHwKCQkJCXN1YkNvbGxlY3Rpb24uaW5jbHVkZXNCeShlYWNoLCBhRnVuY3Rpb24vMikKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aCollection, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aCollection, _aFunction_2",
    ); /* Statements */
    return _reject_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _anySatisfy_2(
          _aCollection,
          sl.annotateFunction(function (_subCollection) {
            /* Statements */
            return _includesBy_3(_subCollection, _each, _aFunction_2);
          }, ["subCollection"]),
        );
      }, ["each"]),
    );
  }, ["self", "aCollection", "aFunction/2"]),
], [
  ["differenceAll"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuZGlmZmVyZW5jZUFsbChhQ29sbGVjdGlvbiwgaXNFcXVhbC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _differenceAll_3(_self, _aCollection, _isEqual_2);
  }, ["self", "aCollection"]),
], [
  ["discreteDelta"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzWmVyby8xKS5pZiB7CgkJCTEKCQl9IHsKCQkJMAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _allSatisfy_2(_self, _isZero_1),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self"]),
], [
  ["doesNotInclude"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5jbHVkZXMoYW5PYmplY3QpLm5vdAoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _not_1(_includes_2(_self, _anObject));
  }, ["self", "anObject"]),
], [
  ["elementType", "elementTypeIfAbsent"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCWFGdW5jdGlvbigpCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBzZWxmLmFueU9uZS50eXBlTmFtZTsKCQkJc2VsZi5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQkJZWFjaC50eXBlTmFtZSA9IGFuc3dlcgoJCQl9LmlmIHsKCQkJCWFuc3dlcgoJCQl9IHsKCQkJCWFGdW5jdGlvbigpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _typeName_1(_anyOne_1(_self));
        return _if_3(
          _allSatisfy_2(
            _self,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _equalsSign_2(_typeName_1(_each), _answer);
            }, ["each"]),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_0();
          }, []),
        );
      }, []),
    );
  }, ["self", "aFunction/0"]),
], [
  ["elementType"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbGVtZW50VHlwZUlmQWJzZW50IHsKCQkJbmlsCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _elementTypeIfAbsent_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self"]),
], [
  ["elementTypes"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IElkZW50aXR5U2V0KCk7CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJYW5zd2VyLmluY2x1ZGUhKGVhY2gudHlwZU5hbWUpCgkJfTsKCQlhbnN3ZXIuTGlzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _IdentitySet_0();
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includeInPlace_2(_answer, _typeName_1(_each));
      }, ["each"]),
    );
    return _List_1(_answer);
  }, ["self"]),
], [
  ["emptyCheck"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmVHJ1ZSB7CgkJCXNlbGYuZXJyb3JFbXB0eUNvbGxlY3Rpb24KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifTrue_2(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _errorEmptyCollection_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["errorEmptyCollection"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignZXJyb3JFbXB0eUNvbGxlY3Rpb24nKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "errorEmptyCollection");
  }, ["self"]),
], [
  ["errorNotFound"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuZXJyb3IoJ2Vycm9yTm90Rm91bmQnLCBbYW5PYmplY3RdKQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _error_3(_self, "errorNotFound", [_anObject]);
  }, ["self", "anObject"]),
], [
  ["errorNotIndexed"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignaXMgbm90IGluZGV4ZWQva2V5ZWQnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "is not indexed/keyed");
  }, ["self"]),
], [
  ["extendedGcd"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA8IDIpLmlmIHsKCQkJc2VsZi5lcnJvcignQGV4dGVuZGVkR2NkOiBzaXplPDInKQoJCX0gewoJCQlsZXQgW2csIGNdID0gc2VsZlsxXS5leHRlbmRlZEdjZChzZWxmWzJdKTsKCQkJMy50b0RvKHNlbGYuc2l6ZSkgeyA6ZWFjaCB8CgkJCQlsZXQgW25leHRHLCBuZXh0Q10gPSBnLmV4dGVuZGVkR2NkKHNlbGZbZWFjaF0pOwoJCQkJZyA6PSBuZXh0RzsKCQkJCWMuYWRkIShuZXh0Qy5sYXN0KQoJCQl9OwoJCQlbZywgY10KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_size_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@extendedGcd: size<2");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(
          _extendedGcd_2(_at_2(_self, 1n), _at_2(_self, 2n)),
          2n,
        );
        let _g = _at_2(__SplVar1, 1n);
        let _c = _at_2(__SplVar1, 2n);
        _toDo_3(
          3n,
          _size_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            let __SplVar2 = _assertIsOfSize_2(
              _extendedGcd_2(_g, _at_2(_self, _each)),
              2n,
            );
            let _nextG = _at_2(__SplVar2, 1n);
            let _nextC = _at_2(__SplVar2, 2n);
            _g = _nextG;
            return _addInPlace_2(_c, _last_1(_nextC));
          }, ["each"]),
        );
        return [_g, _c];
      }, []),
    );
  }, ["self"]),
], [
  ["fillFromInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuZmlsbEZyb21XaXRoIShhQ29sbGVjdGlvbiwgaWRlbnRpdHkvMSkKCX0=",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _fillFromWithInPlace_3(_self, _aCollection, _identity_1);
  }, ["self", "aCollection"]),
], [
  ["gcd"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJMEwKCQl9IHsKCQkJc2VsZi5yZWR1Y2UoZ2NkLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _reduce_2(_self, _gcd_2);
      }, []),
    );
  }, ["self"]),
], [
  ["groupBy"],
  ["self", "keyFunction/1"],
  "eyA6c2VsZiA6a2V5RnVuY3Rpb24vMSB8CgkJbGV0IHJlc3VsdCA9IE1hcCgpOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWxldCBrZXkgPSBrZXlGdW5jdGlvbihlYWNoKTsKCQkJcmVzdWx0LmF0SWZBYnNlbnRQdXQhKGtleSkgewoJCQkJW10KCQkJfS5hZGQhKGVhY2gpCgkJfTsKCQlyZXN1bHQKCX0=",
  sl.annotateFunction(function (_self, _keyFunction_1) {
    sl.splArityCheck(
      _keyFunction_1,
      1,
      "Function definition: _self, _keyFunction_1",
    ); /* Statements */
    let _result = _Map_0();
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _key = _keyFunction_1(_each);
        return _addInPlace_2(
          _atIfAbsentPutInPlace_3(
            _result,
            _key,
            sl.annotateFunction(function () {
              /* Statements */
              return [];
            }, []),
          ),
          _each,
        );
      }, ["each"]),
    );
    return _result;
  }, ["self", "keyFunction/1"]),
], [
  ["ifEmpty"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCWFGdW5jdGlvbigpCgkJfSB7CgkJCXNlbGYKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self", "aFunction/0"]),
], [
  ["ifEmpty"],
  ["self", "emptyFunction/0", "notEmptyFunction/0"],
  "eyA6c2VsZiA6ZW1wdHlGdW5jdGlvbi8wIDpub3RFbXB0eUZ1bmN0aW9uLzAgfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCWVtcHR5RnVuY3Rpb24oKQoJCX0gewoJCQlub3RFbXB0eUZ1bmN0aW9uKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _emptyFunction_0, _notEmptyFunction_0) {
    sl.splArityCheck(
      _emptyFunction_0,
      0,
      "Function definition: _self, _emptyFunction_0, _notEmptyFunction_0",
    );
    sl.splArityCheck(
      _notEmptyFunction_0,
      0,
      "Function definition: _self, _emptyFunction_0, _notEmptyFunction_0",
    ); /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyFunction_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _notEmptyFunction_0();
      }, []),
    );
  }, ["self", "emptyFunction/0", "notEmptyFunction/0"]),
], [
  ["ifEmptyIfNotEmptyDo"],
  ["self", "emptyFunction/0", "f/1"],
  "eyA6c2VsZiA6ZW1wdHlGdW5jdGlvbi8wIDpmLzEgfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCWVtcHR5RnVuY3Rpb24oKQoJCX0gewoJCQlzZWxmLmRvKGYvMSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _emptyFunction_0, _f_1) {
    sl.splArityCheck(
      _emptyFunction_0,
      0,
      "Function definition: _self, _emptyFunction_0, _f_1",
    );
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _emptyFunction_0, _f_1",
    ); /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyFunction_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _do_2(_self, _f_1);
      }, []),
    );
  }, ["self", "emptyFunction/0", "f/1"]),
], [
  ["ifNotEmpty"],
  ["self", "notEmptyFunction/0"],
  "eyA6c2VsZiA6bm90RW1wdHlGdW5jdGlvbi8wIHwKCQlzZWxmLmlzRW1wdHkuaWZGYWxzZSB7CgkJCW5vdEVtcHR5RnVuY3Rpb24oKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _notEmptyFunction_0) {
    sl.splArityCheck(
      _notEmptyFunction_0,
      0,
      "Function definition: _self, _notEmptyFunction_0",
    ); /* Statements */
    return _ifFalse_2(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _notEmptyFunction_0();
      }, []),
    );
  }, ["self", "notEmptyFunction/0"]),
], [
  ["ifNotEmpty"],
  ["self", "notEmptyFunction/0", "emptyFunction/0"],
  "eyA6c2VsZiA6bm90RW1wdHlGdW5jdGlvbi8wIDplbXB0eUZ1bmN0aW9uLzAgfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCWVtcHR5RnVuY3Rpb24oKQoJCX0gewoJCQlub3RFbXB0eUZ1bmN0aW9uKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _notEmptyFunction_0, _emptyFunction_0) {
    sl.splArityCheck(
      _notEmptyFunction_0,
      0,
      "Function definition: _self, _notEmptyFunction_0, _emptyFunction_0",
    );
    sl.splArityCheck(
      _emptyFunction_0,
      0,
      "Function definition: _self, _notEmptyFunction_0, _emptyFunction_0",
    ); /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyFunction_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _notEmptyFunction_0();
      }, []),
    );
  }, ["self", "notEmptyFunction/0", "emptyFunction/0"]),
], [
  ["ifNotEmptyDo"],
  ["self", "f/1"],
  "eyA6c2VsZiA6Zi8xIHwKCQlzZWxmLmlzRW1wdHkuaWZGYWxzZSB7CgkJCXNlbGYuZG8oZi8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _f_1",
    ); /* Statements */
    return _ifFalse_2(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _do_2(_self, _f_1);
      }, []),
    );
  }, ["self", "f/1"]),
], [
  ["intersection"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuc2VsZWN0IHsgOmVhY2ggfAoJCQlhQ29sbGVjdGlvbi5pbmNsdWRlcyhlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _select_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includes_2(_aCollection, _each);
      }, ["each"]),
    );
  }, ["self", "aCollection"]),
], [
  ["intersection"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYubmV3OwoJCXNlbGYuaXNFbXB0eS5pZkZhbHNlIHsKCQkJc2VsZi5hbnlPbmUuZG8geyA6eCB8CgkJCQlzZWxmLmFsbFNhdGlzZnkgeyA6YyB8CgkJCQkJYy5pbmNsdWRlcyh4KQoJCQkJfS5pZlRydWUgewoJCQkJCWFuc3dlci5hZGQhKHgpCgkJCQl9CgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _new_1(_self);
    _ifFalse_2(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _do_2(
          _anyOne_1(_self),
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _ifTrue_2(
              _allSatisfy_2(
                _self,
                sl.annotateFunction(function (_c) {
                  /* Statements */
                  return _includes_2(_c, _x);
                }, ["c"]),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_answer, _x);
              }, []),
            );
          }, ["x"]),
        );
      }, []),
    );
    return _answer;
  }, ["self"]),
], [
  ["isAtom"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
], [
  ["isCollection"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["isDisjoint"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYubm9uZVNhdGlzZnkgeyA6ZWFjaCB8CgkJCWFDb2xsZWN0aW9uLmluY2x1ZGVzKGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _noneSatisfy_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includes_2(_aCollection, _each);
      }, ["each"]),
    );
  }, ["self", "aCollection"]),
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplLmlzWmVybwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isZero_1(_size_1(_self));
  }, ["self"]),
], [
  ["isIntersecting"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuYW55U2F0aXNmeSB7IDplYWNoIHwKCQkJYUNvbGxlY3Rpb24uaW5jbHVkZXMoZWFjaCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _anySatisfy_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includes_2(_aCollection, _each);
      }, ["each"]),
    );
  }, ["self", "aCollection"]),
], [
  ["isNotEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID4gMEwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _greaterThanSign_2(_size_1(_self), 0n);
  }, ["self"]),
], [
  ["isOfSameSizeCheck"],
  ["self", "otherCollection"],
  "eyA6c2VsZiA6b3RoZXJDb2xsZWN0aW9uIHwKCQkob3RoZXJDb2xsZWN0aW9uLnNpemUgPSBzZWxmLnNpemUpLmlmRmFsc2UgewoJCQlzZWxmLmVycm9yKCdpc09mU2FtZVNpemVDaGVjazogbm90IHNhbWUgc2l6ZScsIFtvdGhlckNvbGxlY3Rpb25dKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _otherCollection) {
    /* Statements */
    return _ifFalse_2(
      _equalsSign_2(_size_1(_otherCollection), _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "isOfSameSizeCheck: not same size", [
          _otherCollection,
        ]);
      }, []),
    );
  }, ["self", "otherCollection"]),
], [
  ["isSingleton"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID0gMUwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_size_1(_self), 1n);
  }, ["self"]),
], [
  ["kroneckerDelta"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxFcXVhbC5ib29sZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boole_1(_allEqual_1(_self));
  }, ["self"]),
], [
  ["leafCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdW0geyA6ZWFjaCB8CgkJCWVhY2guaXNDb2xsZWN0aW9uLmlmIHsKCQkJCWVhY2gubGVhZkNvdW50CgkJCX0gewoJCQkJMUwKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _isCollection_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _leafCount_1(_each);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["logSumExp"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogc2VsZi5leHAuc3VtLmxvZyAqLwoJCWxldCBtID0gc2VsZi5tYXg7CgkJbSArIChzZWxmIC0gbSkuZXhwLnN1bS5sb2cKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _max_1(_self);
    return _plusSign_2(_m, _log_1(_sum_1(_exp_1(_hyphenMinus_2(_self, _m)))));
  }, ["self"]),
], [
  ["maxIfEmpty"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuaWZFbXB0eSB7CgkJCWFGdW5jdGlvbigpCgkJfSB7CgkJCXNlbGYubWF4CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _ifEmpty_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _max_1(_self);
      }, []),
    );
  }, ["self", "aFunction/0"]),
], [
  ["minIfEmpty"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuaWZFbXB0eSB7CgkJCWFGdW5jdGlvbigpCgkJfSB7CgkJCXNlbGYubWluCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _ifEmpty_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _min_1(_self);
      }, []),
    );
  }, ["self", "aFunction/0"]),
], [
  ["normalizeRange"],
  ["self", "minMax"],
  "eyA6c2VsZiA6bWluTWF4IHwKCQlsZXQgW2ksIGpdID0gc2VsZi5taW5NYXg7CgkJKGkgPSBqKS5pZiB7CgkJCWxldCBuID0gc2VsZi5zaXplOwoJCQlsZXQgW3AsIHFdID0gbWluTWF4OwoJCQkoaSA8IHApLmlmIHsKCQkJCUxpc3QobiwgcCkKCQkJfSB7CgkJCQkoaiA+IHEpLmlmIHsKCQkJCQlMaXN0KG4sIHEpCgkJCQl9IHsKCQkJCQlzZWxmCgkJCQl9CgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNjYWxlKFtpLCBqXSwgbWluTWF4KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _minMax) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_minMax_1(_self), 2n);
    let _i = _at_2(__SplVar3, 1n);
    let _j = _at_2(__SplVar3, 2n);
    return _if_3(
      _equalsSign_2(_i, _j),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _size_1(_self);
        let __SplVar4 = _assertIsOfSize_2(_minMax, 2n);
        let _p = _at_2(__SplVar4, 1n);
        let _q = _at_2(__SplVar4, 2n);
        return _if_3(
          _lessThanSign_2(_i, _p),
          sl.annotateFunction(function () {
            /* Statements */
            return _List_2(_n, _p);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _greaterThanSign_2(_j, _q),
              sl.annotateFunction(function () {
                /* Statements */
                return _List_2(_n, _q);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _self;
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _rescale_3(_self, [_i, _j], _minMax);
      }, []),
    );
  }, ["self", "minMax"]),
], [
  ["normalizeSignal"],
  ["self", "minMax"],
  "eyA6c2VsZiA6bWluTWF4IHwKCQlsZXQgeCA9IHNlbGYubWluLmFicy5tYXgoc2VsZi5tYXguYWJzKTsKCQlzZWxmLnJlc2NhbGUoW3gubmVnYXRlLCB4XSwgbWluTWF4KQoJfQ==",
  sl.annotateFunction(function (_self, _minMax) {
    /* Statements */
    let _x = _max_2(_abs_1(_min_1(_self)), _abs_1(_max_1(_self)));
    return _rescale_3(_self, [_negate_1(_x), _x], _minMax);
  }, ["self", "minMax"]),
], [
  ["normalizeSignal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub3JtYWxpemVTaWduYWwoWy0xLjAgMS4wXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _normalizeSignal_2(_self, [-1.0, 1.0]);
  }, ["self"]),
], [
  ["normalizeSum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAvIHNlbGYuc3VtCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_self, _sum_1(_self));
  }, ["self"]),
], [
  ["not"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG5vdC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _not_1);
  }, ["self"]),
], [
  ["nub", "unique"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlsZXQgc2VlbiA9IGNvbXBhcmF0b3IvMi5jb21wYXJhdG9yVG9TZXRPckxpc3Q7CgkJc2VsZi5zZWxlY3QgeyA6ZWFjaCB8CgkJCXNlZW4uaW5jbHVkZXMoZWFjaCkuaWYgewoJCQkJZmFsc2UKCQkJfSB7CgkJCQlzZWVuLmluY2x1ZGUhKGVhY2gpOwoJCQkJdHJ1ZQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    ); /* Statements */
    let _seen = _comparatorToSetOrList_1(_comparator_2);
    return _select_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _includes_2(_seen, _each),
          sl.annotateFunction(function () {
            /* Statements */
            return false;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _includeInPlace_2(_seen, _each);
            return true;
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "comparator/2"]),
], [
  ["one"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLm9uZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _one_1(_each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["powerSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYucG93ZXJTZXREbyB7IDplYWNoIHwKCQkJYW5zd2VyLmFkZCEoZWFjaCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _powerSetDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["powerSetDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBzaXplID0gMiBeIHNlbGYuc2l6ZTsKCQlsZXQgcG93ZXJzT2ZUd28gPSAyIF4gMC50byhzZWxmLnNpemUgLSAxKTsKCQlsZXQgbGlzdCA9IHNlbGYuTGlzdDsKCQkwLnRvRG8oc2l6ZSAtIDEpIHsgOmkgfAoJCQlsZXQgc3Vic2V0ID0gc2VsZi5uZXc7CgkJCXBvd2Vyc09mVHdvLndpdGhJbmRleERvIHsgOmVhY2ggOmogfAoJCQkJKGkgLy8gZWFjaCAlIDIgIT0gMCkuaWZUcnVlIHsKCQkJCQlzdWJzZXQuaW5jbHVkZSEobGlzdFtqXSkKCQkJCX0KCQkJfTsKCQkJYUZ1bmN0aW9uKHN1YnNldCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _size = _circumflexAccent_2(2n, _size_1(_self));
    let _powersOfTwo = _circumflexAccent_2(
      2n,
      _to_2(0n, _hyphenMinus_2(_size_1(_self), 1n)),
    );
    let _list = _List_1(_self);
    return _toDo_3(
      0n,
      _hyphenMinus_2(_size, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _subset = _new_1(_self);
        _withIndexDo_2(
          _powersOfTwo,
          sl.annotateFunction(function (_each, _j) {
            /* Statements */
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(
                _percentSign_2(_solidusSolidus_2(_i, _each), 2n),
                0n,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _includeInPlace_2(_subset, _at_2(_list, _j));
              }, []),
            );
          }, ["each", "j"]),
        );
        return _aFunction_1(_subset);
      }, ["i"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydzaXplJ10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["size"];
  }, ["self"]),
], [
  ["randomChoice"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCXsKCQkJbGV0IHJhbmRvbUluZGV4ID0gci5uZXh0UmFuZG9tU21hbGxJbnRlZ2VyKDFMLCBzZWxmLnNpemUpOwoJCQlsZXQgaW5kZXggPSAxTDsKCQkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkJCShpbmRleCA9IHJhbmRvbUluZGV4KS5pZlRydWUgewoJCQkJCQllYWNoLnJldHVybgoJCQkJCX07CgkJCQkJaW5kZXggOj0gaW5kZXggKyAxTAoJCQkJfQoJCQl9CgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _randomIndex = _nextRandomSmallInteger_3(_r, 1n, _size_1(_self));
        let _index = 1n;
        return _withReturn_1(sl.annotateFunction(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Function definition: _return_1",
          ); /* Statements */
          return _do_2(
            _self,
            sl.annotateFunction(function (_each) {
              /* Statements */
              _ifTrue_2(
                _equalsSign_2(_index, _randomIndex),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(_each);
                }, []),
              );
              return _index = _plusSign_2(_index, 1n);
            }, ["each"]),
          );
        }, ["return/1"]));
      }, []),
      _shape,
    );
  }, ["self", "r", "shape"]),
], [
  ["randomElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYW5kb21DaG9pY2Uoc3lzdGVtLCBbXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _randomChoice_3(_self, _system, []);
  }, ["self"]),
], [
  ["rankedMax"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJKG4gPCAwKS5pZiB7CgkJCXNlbGYucmFua2VkTWluKG4ubmVnYXRlKQoJCX0gewoJCQlsZXQgbSA9IHNlbGYuc2l6ZTsKCQkJc2VsZi5xdWFudGlsZSgobSAtIG4gKyAxKSAvIG0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _rankedMin_2(_self, _negate_1(_n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _size_1(_self);
        return _quantile_2(
          _self,
          _solidus_2(_plusSign_2(_hyphenMinus_2(_m, _n), 1n), _m),
        );
      }, []),
    );
  }, ["self", "n"]),
], [
  ["rankedMin"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJKG4gPCAwKS5pZiB7CgkJCXNlbGYucmFua2VkTWF4KG4ubmVnYXRlKQoJCX0gewoJCQlzZWxmLnF1YW50aWxlKG4gLyBzZWxmLnNpemUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _rankedMax_2(_self, _negate_1(_n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _quantile_2(_self, _solidus_2(_n, _size_1(_self)));
      }, []),
    );
  }, ["self", "n"]),
], [
  ["reject"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuc2VsZWN0IHsgOmVsZW1lbnQgfAoJCQlhRnVuY3Rpb24oZWxlbWVudCkubm90CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _select_2(
      _self,
      sl.annotateFunction(function (_element) {
        /* Statements */
        return _not_1(_aFunction_1(_element));
      }, ["element"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["rescale"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXNjYWxlKAoJCQlbc2VsZi5kZWVwTWluLCBzZWxmLmRlZXBNYXhdLAoJCQlbMEwsIDFMXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rescale_3(_self, [_deepMin_1(_self), _deepMax_1(_self)], [0n, 1n]);
  }, ["self"]),
], [
  ["selectDuplicates"],
  ["c", "comparator/2"],
  "eyA6YyA6Y29tcGFyYXRvci8yIHwKCQlsZXQgZCA9IGMuZHVwbGljYXRlc1NldChjb21wYXJhdG9yLzIpOwoJCWMuc2VsZWN0IHsgOnggfAoJCQlkLmluY2x1ZGVzKHgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_c, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _c, _comparator_2",
    ); /* Statements */
    let _d = _duplicatesSet_2(_c, _comparator_2);
    return _select_2(
      _c,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _includes_2(_d, _x);
      }, ["x"]),
    );
  }, ["c", "comparator/2"]),
], [
  ["subsets"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLnBvd2VyU2V0RG8geyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihlYWNoKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoZWFjaCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = [];
    _powerSetDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _aFunction_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _each);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["symmetricDifference"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuZGlmZmVyZW5jZShhQ29sbGVjdGlvbikudW5pb24oCgkJCWFDb2xsZWN0aW9uLmRpZmZlcmVuY2Uoc2VsZikKCQkpCgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _union_2(
      _difference_2(_self, _aCollection),
      _difference_2(_aCollection, _self),
    );
  }, ["self", "aCollection"]),
], [
  ["take"],
  ["self", "maxNumberOfElements"],
  "eyA6c2VsZiA6bWF4TnVtYmVyT2ZFbGVtZW50cyB8CgkJc2VsZi5hbnkoCgkJCW1heE51bWJlck9mRWxlbWVudHMubWluKHNlbGYuc2l6ZSkKCQkpCgl9",
  sl.annotateFunction(function (_self, _maxNumberOfElements) {
    /* Statements */
    return _any_2(_self, _min_2(_maxNumberOfElements, _size_1(_self)));
  }, ["self", "maxNumberOfElements"]),
], [
  ["tally"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuZGV0ZWN0SW5kZXhJZkZvdW5kSWZOb25lIHsgOmVudHJ5IHwKCQkJCWFGdW5jdGlvbihlbnRyeVsxXSwgZWFjaCkKCQkJfSB7IDppbmRleCB8CgkJCQlsZXQgZW50cnkgPSBhbnN3ZXJbaW5kZXhdOwoJCQkJZW50cnlbMl0gOj0gZW50cnlbMl0gKyAxTAoJCQl9IHsKCQkJCWFuc3dlci5hZGQhKFtlYWNoLCAxTF0pCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _answer = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _detectIndexIfFoundIfNone_4(
          _answer,
          sl.annotateFunction(function (_entry) {
            /* Statements */
            return _aFunction_2(_at_2(_entry, 1n), _each);
          }, ["entry"]),
          sl.annotateFunction(function (_index) {
            /* Statements */
            let _entry = _at_2(_answer, _index);
            return _putInPlace_3(
              _entry,
              2n,
              _plusSign_2(_at_2(_entry, 2n), 1n),
            );
          }, ["index"]),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, [_each, 1n]);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aFunction/2"]),
], [
  ["tally"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50YWxseShpc0VxdWFsLzIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tally_2(_self, _isEqual_2);
  }, ["self"]),
], [
  ["threshold"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJc2VsZi5kZWVwQ29sbGVjdCB7IDplYWNoIHwKCQkJKGVhY2guYWJzIDwgZXBzaWxvbikuaWYgewoJCQkJZWFjaC56ZXJvCgkJCX0gewoJCQkJZWFjaAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    return _deepCollect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_abs_1(_each), _epsilon),
          sl.annotateFunction(function () {
            /* Statements */
            return _zero_1(_each);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _each;
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "epsilon"]),
], [
  ["threshold"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aHJlc2hvbGQoMTBFLTEwKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _threshold_2(_self, _times_2(10n, _power_2(10n, -10n)));
  }, ["self"]),
], [
  ["union"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYuYW55T25lLm5ldzsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuaW5jbHVkZUFsbCEoZWFjaCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _new_1(_anyOne_1(_self));
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includeAllInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["withLevelCollect"],
  ["self", "aFunction/2", "level"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgOmxldmVsIHwKCQlsZXQgdHlwZSA9IHNlbGYudHlwZU5hbWU7CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQkoZWFjaC50eXBlTmFtZSA9IHR5cGUpLmlmIHsKCQkJCWFGdW5jdGlvbihlYWNoLndpdGhMZXZlbENvbGxlY3QoYUZ1bmN0aW9uLzIsIGxldmVsICsgMSksIGxldmVsKQoJCQl9IHsKCQkJCWFGdW5jdGlvbihlYWNoLCBsZXZlbCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_2, _level) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2, _level",
    ); /* Statements */
    let _type = _typeName_1(_self);
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_typeName_1(_each), _type),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_2(
              _withLevelCollect_3(_each, _aFunction_2, _plusSign_2(_level, 1n)),
              _level,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_2(_each, _level);
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "aFunction/2", "level"]),
], [
  ["withLevelCollect"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihzZWxmLndpdGhMZXZlbENvbGxlY3QoYUZ1bmN0aW9uLzIsIDEpLCAwKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_withLevelCollect_3(_self, _aFunction_2, 1n), 0n);
  }, ["self", "aFunction/2"]),
], [
  ["zero"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnplcm8KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _zero_1(_each);
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Collection", [[
  ["depth"],
  ["self"],
  "eyA6c2VsZiB8CgkJMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
], [
  ["isAtom"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["isCollection"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
]]);

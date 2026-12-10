_declareTrait_2("@Remove", "Remove");
_declareMethodList_3(["@Remove"], "Remove", [[
  ["remove"],
  ["self", "oldObject"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IHwKCQlsZXQgYW5zd2VyID0gc2VsZi5jb3B5OwoJCWFuc3dlci5yZW1vdmUhKG9sZE9iamVjdCk7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _oldObject) {
    /* Statements */
    let _answer = _copy_1(_self);
    _removeInPlace_2(_answer, _oldObject);
    return _answer;
  }, ["self", "oldObject"]),
], [
  ["removeInPlace"],
  ["self", "oldObject"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IHwKCQlzZWxmLnJlbW92ZUlmQWJzZW50IShvbGRPYmplY3QpIHsKCQkJc2VsZi5lcnJvck5vdEZvdW5kKG9sZE9iamVjdCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _oldObject) {
    /* Statements */
    return _removeIfAbsentInPlace_3(
      _self,
      _oldObject,
      sl.annotateFunction(function () {
        /* Statements */
        return _errorNotFound_2(_self, _oldObject);
      }, []),
    );
  }, ["self", "oldObject"]),
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJc2VsZi5yZW1vdmUhKGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _removeInPlace_2(_self, _each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["removeAllInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCShhQ29sbGVjdGlvbiA9PSBzZWxmKS5pZiB7CgkJCXNlbGYucmVtb3ZlQWxsIQoJCX0gewoJCQlhQ29sbGVjdGlvbi5kbyB7IDplYWNoIHwKCQkJCXNlbGYucmVtb3ZlIShlYWNoKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _if_3(
      _equalsSignEqualsSign_2(_aCollection, _self),
      sl.annotateFunction(function () {
        /* Statements */
        return _removeAllInPlace_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _do_2(
          _aCollection,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _removeInPlace_2(_self, _each);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self", "aCollection"]),
], [
  ["removeAllEqualToInPlace"],
  ["self", "oldObject"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IHwKCQlzZWxmLnJlbW92ZUFsbFN1Y2hUaGF0ISB7IDplYWNoIHwKCQkJZWFjaCA9IG9sZE9iamVjdAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _oldObject) {
    /* Statements */
    return _removeAllSuchThatInPlace_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_each, _oldObject);
      }, ["each"]),
    );
  }, ["self", "oldObject"]),
], [
  ["removeAllFoundInInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmRvIHsgOmVhY2ggfAoJCQlzZWxmLnJlbW92ZUlmQWJzZW50IShlYWNoKSB7CgkJCX0KCQl9OwoJCWFDb2xsZWN0aW9uCgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    _do_2(
      _aCollection,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _removeIfAbsentInPlace_3(
          _self,
          _each,
          sl.annotateFunction(function () {
          }, []),
        );
      }, ["each"]),
    );
    return _aCollection;
  }, ["self", "aCollection"]),
], [
  ["removeAllSuchThatInPlace"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY29weS5kbyB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKGVhY2gpLmlmVHJ1ZSB7CgkJCQlzZWxmLnJlbW92ZSEoZWFjaCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(
      _copy_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _aFunction_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _removeInPlace_2(_self, _each);
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["removeIfAbsentInPlace"],
  ["self", "oldObject", "exceptionFunction"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IDpleGNlcHRpb25GdW5jdGlvbiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BSZW1vdmU+PnJlbW92ZUlmQWJzZW50IScpCgl9",
  sl.annotateFunction(function (_self, _oldObject, _exceptionFunction) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Remove>>removeIfAbsent!");
  }, ["self", "oldObject", "exceptionFunction"]),
], [
  ["withoutInPlace"],
  ["self", "oldObject"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IHwKCQlzZWxmLnJlbW92ZUFsbFN1Y2hUaGF0ISB7IDplYWNoIHwKCQkJZWFjaCA9IG9sZE9iamVjdAoJCX07CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _oldObject) {
    /* Statements */
    _removeAllSuchThatInPlace_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_each, _oldObject);
      }, ["each"]),
    );
    return _self;
  }, ["self", "oldObject"]),
], [
  ["withoutAllInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYucmVtb3ZlQWxsU3VjaFRoYXQhIHsgOmVhY2ggfAoJCQlhQ29sbGVjdGlvbi5pbmNsdWRlcyhlYWNoKQoJCX07CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    _removeAllSuchThatInPlace_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includes_2(_aCollection, _each);
      }, ["each"]),
    );
    return _self;
  }, ["self", "aCollection"]),
]]);

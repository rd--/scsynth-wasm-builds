_declareTrait_2("@UserEventTarget", "UserEventTarget");
_declareMethodList_3(["@UserEventTarget"], "UserEventTarget", [[
  ["addEventListener"],
  ["self", "aString", "aFunction/1"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZXZlbnRMaXN0ZW5lcnMuYXRJZlByZXNlbnRJZkFic2VudChhU3RyaW5nKSB7IDphU2V0IHwKCQkJYVNldC5hZGQhKGFGdW5jdGlvbi8xKQoJCX0gewoJCQlzZWxmLmV2ZW50TGlzdGVuZXJzW2FTdHJpbmddIDo9IElkZW50aXR5U2V0W2FGdW5jdGlvbi8xXQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aString, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aString, _aFunction_1",
    ); /* Statements */
    return _atIfPresentIfAbsent_4(
      _eventListeners_1(_self),
      _aString,
      sl.annotateFunction(function (_aSet) {
        /* Statements */
        return _addInPlace_2(_aSet, _aFunction_1);
      }, ["aSet"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(
          _eventListeners_1(_self),
          _aString,
          _IdentitySet_1([_aFunction_1]),
        );
      }, []),
    );
  }, ["self", "aString", "aFunction/1"]),
], [
  ["dispatchEvent"],
  ["self", "event"],
  "eyA6c2VsZiA6ZXZlbnQgfAoJCXNlbGYuZXZlbnRMaXN0ZW5lcnMuYXRJZlByZXNlbnQoZXZlbnQudHlwZSkgeyA6YVNldCB8CgkJCWFTZXQuZG8geyA6Zi8xIHwKCQkJCWYoZXZlbnQpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _event) {
    /* Statements */
    return _atIfPresent_3(
      _eventListeners_1(_self),
      _type_1(_event),
      sl.annotateFunction(function (_aSet) {
        /* Statements */
        return _do_2(
          _aSet,
          sl.annotateFunction(function (_f_1) {
            sl.splArityCheck(
              _f_1,
              1,
              "Function definition: _f_1",
            ); /* Statements */
            return _f_1(_event);
          }, ["f/1"]),
        );
      }, ["aSet"]),
    );
  }, ["self", "event"]),
]]);

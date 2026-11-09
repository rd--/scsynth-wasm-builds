sl.addTrait("@UserEventTarget", "UserEventTarget");

sl.addMethodToExistingTrait(
  "@UserEventTarget",
  "UserEventTarget",
  "addEventListener",
  ["self", "aString", "aBlock/1"],
  sl.annotateFunction(function (_self, _aString, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aString, _aBlock_1",
    ); /* Statements */
    return _atIfPresentIfAbsent_4(
      _eventListeners_1(_self),
      _aString,
      sl.annotateFunction(function (_aSet) {
        /* Statements */
        return _addInPlace_2(_aSet, _aBlock_1);
      }, ["aSet"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(
          _eventListeners_1(_self),
          _aString,
          _IdentitySet_1([_aBlock_1]),
        );
      }, []),
    );
  }, ["self", "aString", "aBlock/1"]),
  "{ :self :aString :aBlock/1 |\n\t\tself.eventListeners.atIfPresentIfAbsent(aString) { :aSet |\n\t\t\taSet.add!(aBlock/1)\n\t\t} {\n\t\t\tself.eventListeners[aString] := IdentitySet[aBlock/1]\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@UserEventTarget",
  "UserEventTarget",
  "dispatchEvent",
  ["self", "event"],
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
              "Block definition: _f_1",
            ); /* Statements */
            return _f_1(_event);
          }, ["f/1"]),
        );
      }, ["aSet"]),
    );
  }, ["self", "event"]),
  "{ :self :event |\n\t\tself.eventListeners.atIfPresent(event.type) { :aSet |\n\t\t\taSet.do { :f/1 |\n\t\t\t\tf(event)\n\t\t\t}\n\t\t}\n\t}",
);

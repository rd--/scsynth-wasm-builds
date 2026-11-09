sl.addType(
  false,
  "Stack",
  "Stack",
  ["@Object", "@Copy", "@Store", "@Equal"],
  ["linkedList"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Stack",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Stack",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Stack",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Stack",
);

sl.addMethodToExistingType(
  "Stack",
  "Stack",
  "errorEmptyStack",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "Stack is empty");
  }, ["self"]),
  "{ :self |\n\t\tself.error('Stack is empty')\n\t}",
);

sl.addMethodToExistingType(
  "Stack",
  "Stack",
  "isEmpty",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isEmpty_1(_linkedList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.linkedList.isEmpty\n\t}",
);

sl.addMethodToExistingType(
  "Stack",
  "Stack",
  "isEqualBy",
  ["self", "aStack", "aBlock/2"],
  sl.annotateFunction(function (_self, _aStack, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aStack, _aBlock_2",
    ); /* Statements */
    return _ampersand_2(
      _isStack_1(_aStack),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_2(_linkedList_1(_self), _linkedList_1(_aStack));
      }, []),
    );
  }, ["self", "aStack", "aBlock/2"]),
  "{ :self :aStack :aBlock/2 |\n\t\taStack.isStack & {\n\t\t\taBlock(self.linkedList, aStack.linkedList)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Stack",
  "Stack",
  "isNotEmptyCheck",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifTrue_2(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _errorEmptyStack_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isEmpty.ifTrue {\n\t\t\tself.errorEmptyStack\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Stack",
  "Stack",
  "peek",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _list = _linkedList_1(_self);
    return _if_3(
      _isEmpty_1(_list),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _first_1(_list);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet list = self.linkedList;\n\t\tlist.isEmpty.if {\n\t\t\tnil\n\t\t} {\n\t\t\tlist.first\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Stack",
  "Stack",
  "popInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _list = _linkedList_1(_self);
    return _if_3(
      _isEmpty_1(_list),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _removeFirstInPlace_1(_list);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet list = self.linkedList;\n\t\tlist.isEmpty.if {\n\t\t\tnil\n\t\t} {\n\t\t\tlist.removeFirst!\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Stack",
  "Stack",
  "postCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linkedListMutateInPlace_2(_self, _copy_1(_linkedList_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.linkedList := self.linkedList.copy\n\t}",
);

sl.addMethodToExistingType(
  "Stack",
  "Stack",
  "pushInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    _addFirstInPlace_2(_linkedList_1(_self), _anObject);
    return _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.linkedList.addFirst!(anObject);\n\t\tanObject\n\t}",
);

sl.addMethodToExistingType(
  "Stack",
  "Stack",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_linkedList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.linkedList.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "Stack",
  "Stack",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeSlots_2(_newStack_0(), _LinkedList_0());
  }, []),
  "{\n\t\tnewStack().initializeSlots(LinkedList())\n\t}",
);

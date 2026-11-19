sl.addType(
  true,
  "PriorityQueue",
  "PriorityQueue",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "PriorityQueue",
);

sl.addMethodToExistingType(
  "PriorityQueue",
  "PriorityQueue",
  "isEmpty",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_size_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.size = 0\n\t}",
);

sl.addMethodToExistingType(
  "PriorityQueue",
  "PriorityQueue",
  "peek",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.peek() || null;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.peek() || null;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "PriorityQueue",
  "PriorityQueue",
  "peekPriority",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.peekValue() || null;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.peekValue() || null;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "PriorityQueue",
  "PriorityQueue",
  "popInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.pop();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.pop();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "PriorityQueue",
  "PriorityQueue",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["size"];
  }, ["self"]),
  "{ :self |\n\t\t['size']\n\t}",
);

sl.addMethodToExistingType(
  "PriorityQueue",
  "PriorityQueue",
  "pushAllWithPriorityInPlace",
  ["self", "associationsList"],
  sl.annotateFunction(function (_self, _associationsList) {
    /* Statements */
    return _do_2(
      _associationsList,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _pushWithPriorityInPlace_3(
          _self,
          _key_1(_each),
          _value_1(_each),
        );
      }, ["each"]),
    );
  }, ["self", "associationsList"]),
  "{ :self :associationsList |\n\t\tassociationsList.do { :each |\n\t\t\tself.pushWithPriority!(each.key, each.value)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "PriorityQueue",
  "PriorityQueue",
  "pushWithPriorityInPlace",
  ["self", "item", "priority"],
  sl.annotateFunction(function (_self, _item, _priority) {
    /* Primitive */
    return _self.push(
      _item,
      sl.toFloat(_priority),
    );
  }, ["self", "item", "priority"]),
  "{ :self :item :priority |\n\t\t<primitive:\n\t\treturn _self.push(\n\t\t\t_item,\n\t\t\tsl.toFloat(_priority)\n\t\t);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "PriorityQueue",
  "PriorityQueue",
  "removeAllInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    _self.clear();
    /* Statements */
    return null;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\t_self.clear();\n\t\t>\n\t\tnil\n\t}",
);

sl.addMethodToExistingType(
  "PriorityQueue",
  "PriorityQueue",
  "removeAllAndShrinkInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _removeAllInPlace_1(_self);
    return _shrinkInPlace_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.removeAll!;\n\t\tself.shrink!\n\t}",
);

sl.addMethodToExistingType(
  "PriorityQueue",
  "PriorityQueue",
  "shrinkInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.shrink();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.shrink();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "PriorityQueue",
  "PriorityQueue",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.length);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.toInteger(_self.length);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "PriorityQueue",
  "PriorityQueue",
  [],
  sl.annotateFunction(function () {
    /* Primitive */
    return new sl.PriorityQueue();
  }, []),
  "{\n\t\t<primitive: return new sl.PriorityQueue();>\n\t}",
);

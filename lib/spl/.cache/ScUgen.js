_declareType_6("ScUgen", true, "ScUgen", ["@Object"], [], null);
_declareMethodList_3(["ScUgen"], "ScUgen", [[
  ["displayName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmRpc3BsYXlOYW1lKCk7PgoJfQ==",
  function (_self) {
    return _self.displayName();
  },
], [
  ["id"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlkPgoJfQ==",
  function (_self) {
    return _self.id;
  },
], [
  ["inputList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlucHV0QXJyYXk+Cgl9",
  function (_self) {
    return _self.inputArray;
  },
], [
  ["localControl"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxvY2FsQ29udHJvbD4KCX0=",
  function (_self) {
    return _self.localControl;
  },
], [
  ["multipleRootGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm11bHRpcGxlUm9vdEdyYXBoPgoJfQ==",
  function (_self) {
    return _self.multipleRootGraph;
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5hbWU+Cgl9",
  function (_self) {
    return _self.name;
  },
], [
  ["numberOfChannels"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm51bUNoYW5uZWxzPgoJfQ==",
  function (_self) {
    return _self.numChannels;
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJyUoJSknLmZvcm1hdCgKCQkJWwoJCQkJc2VsZi5uYW1lLAoJCQkJc2VsZi5pbnB1dExpc3QuY29sbGVjdChwcmludFN0cmluZy8xKS5jb21tYVNlcGFyYXRlZAoJCQldCgkJKQoJfQ==",
  function (_self) {
    return _format_2("%(%)", [
      _name_1(_self),
      _commaSeparated_1(_collect_2(_inputList_1(_self), _printString_1)),
    ]);
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyduYW1lJywgJ251bWJlck9mQ2hhbm5lbHMnLCAncmF0ZScsICdzcGVjaWFsSW5kZXgnLCAnaWQnLCAnaW5wdXRMaXN0JywgJ211bHRpcGxlUm9vdEdyYXBoJywgJ2xvY2FsQ29udHJvbCddCgl9",
  function (_self) {
    return [
      "name",
      "numberOfChannels",
      "rate",
      "specialIndex",
      "id",
      "inputList",
      "multipleRootGraph",
      "localControl",
    ];
  },
], [
  ["rate"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJhdGU+Cgl9",
  function (_self) {
    return _self.rate;
  },
], [
  ["specialIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNwZWNpYWxJbmRleD4KCX0=",
  function (_self) {
    return _self.specialIndex;
  },
]]);

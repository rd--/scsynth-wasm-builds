_declareMethodList_3(["String"], "BuiltinMethods", [[
  ["declareTrait"],
  ["traitName", "packageName"],
  "eyA6dHJhaXROYW1lIDpwYWNrYWdlTmFtZSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF90cmFpdE5hbWU7CgkJY29uc3QgcDIgPSBfcGFja2FnZU5hbWU7CgkJc2wuZGVjbGFyZVRyYWl0KHAxLCBwMik7CgkJPgoJCW5pbAoJfQ==",
  function (_traitName, _packageName) {
    const p1 = _traitName;
    const p2 = _packageName;
    sl.declareTrait(p1, p2);
    return null;
  },
], [
  ["declareType"],
  [
    "typeName",
    "isHostType",
    "packageName",
    "traitNameList",
    "slotNameList",
    "uncheckedConstructorTypeOrTraitName",
  ],
  "eyA6dHlwZU5hbWUgOmlzSG9zdFR5cGUgOnBhY2thZ2VOYW1lIDp0cmFpdE5hbWVMaXN0IDpzbG90TmFtZUxpc3QgOnVuY2hlY2tlZENvbnN0cnVjdG9yVHlwZU9yVHJhaXROYW1lIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3R5cGVOYW1lOwoJCWNvbnN0IHAyID0gX2lzSG9zdFR5cGU7CgkJY29uc3QgcDMgPSBfcGFja2FnZU5hbWU7CgkJY29uc3QgcDQgPSBfdHJhaXROYW1lTGlzdDsKCQljb25zdCBwNSA9IF9zbG90TmFtZUxpc3Q7CgkJY29uc3QgcDYgPSBfdW5jaGVja2VkQ29uc3RydWN0b3JUeXBlT3JUcmFpdE5hbWU7CgkJc2wuZGVjbGFyZVR5cGUocDEsIHAyLCBwMywgcDQsIHA1LCBwNik7CgkJPgoJCW5pbAoJfQ==",
  function (
    _typeName,
    _isHostType,
    _packageName,
    _traitNameList,
    _slotNameList,
    _uncheckedConstructorTypeOrTraitName,
  ) {
    const p1 = _typeName;
    const p2 = _isHostType;
    const p3 = _packageName;
    const p4 = _traitNameList;
    const p5 = _slotNameList;
    const p6 = _uncheckedConstructorTypeOrTraitName;
    sl.declareType(p1, p2, p3, p4, p5, p6);
    return null;
  },
], [
  ["readLocalBinaryFile"],
  ["fileName"],
  "eyA6ZmlsZU5hbWUgfAoJCTxwcmltaXRpdmU6CS8qIChTdHJpbmcpIC0+IFByb21pc2UgKi8KCQljb25zdCBwMSA9IF9maWxlTmFtZTsKCQlyZXR1cm4gc2wucmVhZExvY2FsQmluYXJ5RmlsZShwMSk7CgkJPgoJfQ==",
  function (_fileName) {
    const p1 = _fileName;
    return sl.readLocalBinaryFile(p1);
  },
]]);
_declareMethodList_3(["List"], "BuiltinMethods", [[
  ["declareMethodList"],
  ["typeOrTraitNameList", "packageName", "methodDefinitionList"],
  "eyA6dHlwZU9yVHJhaXROYW1lTGlzdCA6cGFja2FnZU5hbWUgOm1ldGhvZERlZmluaXRpb25MaXN0IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3R5cGVPclRyYWl0TmFtZUxpc3Q7CgkJY29uc3QgcDIgPSBfcGFja2FnZU5hbWU7CgkJY29uc3QgcDMgPSBfbWV0aG9kRGVmaW5pdGlvbkxpc3Q7CgkJc2wuZGVjbGFyZU1ldGhvZExpc3QocDEsIHAyLCBwMyk7CgkJPgoJCW5pbAoJfQ==",
  function (_typeOrTraitNameList, _packageName, _methodDefinitionList) {
    const p1 = _typeOrTraitNameList;
    const p2 = _packageName;
    const p3 = _methodDefinitionList;
    sl.declareMethodList(p1, p2, p3);
    return null;
  },
], [
  ["loadPackageSequence"],
  ["packageNameList"],
  "eyA6cGFja2FnZU5hbWVMaXN0IHwKCQk8cHJpbWl0aXZlOgkvKiAoU3RyaW5nW10pIC0+IE5pbCAqLwoJCWNvbnN0IHAxID0gX3BhY2thZ2VOYW1lTGlzdDsKCQlzbC5sb2FkUGFja2FnZVNlcXVlbmNlKHAxKTsKCQk+CgkJbmlsCgl9",
  function (_packageNameList) {
    const p1 = _packageNameList;
    sl.loadPackageSequence(p1);
    return null;
  },
], [
  ["readLocalPackages"],
  ["qualifiedPackageNameList"],
  "eyA6cXVhbGlmaWVkUGFja2FnZU5hbWVMaXN0IHwKCQk8cHJpbWl0aXZlOiAJLyogKFN0cmluZ1tdKSAtPiBQcm9taXNlICovCgkJY29uc3QgcDEgPSBfcXVhbGlmaWVkUGFja2FnZU5hbWVMaXN0OwoJCXJldHVybiBzbC5yZWFkTG9jYWxQYWNrYWdlcyhwMSk7CgkJPgoJfQ==",
  function (_qualifiedPackageNameList) {
    const p1 = _qualifiedPackageNameList;
    return sl.readLocalPackages(p1);
  },
]]);

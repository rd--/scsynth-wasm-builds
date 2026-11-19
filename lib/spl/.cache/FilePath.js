sl.addType(
  false,
  "FilePath",
  "FilePath",
  ["@Object", "@Store", "@Equal"],
  ["pathString"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "FilePath",
);

sl.copyTraitMethodsToType(
  "@Store",
  "FilePath",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "FilePath",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "Url",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fileUrl_1(_pathString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.pathString.fileUrl\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "absolutePathString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _path = _pathString_1(_self);
    return _if_3(
      _pathIsAbsolute_1(_path),
      sl.annotateFunction(function () {
        /* Statements */
        return _path;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "absolutePathString");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet path = self.pathString;\n\t\tpath.pathIsAbsolute.if {\n\t\t\tpath\n\t\t} {\n\t\t\tself.error('absolutePathString')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "baseName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pathBaseName_1(_pathString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.pathString.pathBaseName\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "directory",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pathDirectory_1(_pathString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.pathString.pathDirectory\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "directoryExists",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _directoryExists_2(_system, _pathString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tsystem.directoryExists(self.pathString)\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "extension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pathExtension_1(_pathString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.pathString.pathExtension\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "fileExists",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fileExists_2(_system, _pathString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tsystem.fileExists(self.pathString)\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "fileInformation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fileInformation_2(_system, _pathString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tsystem.fileInformation(self.pathString)\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "makeDirectory",
  ["self", "recursive", "mode"],
  sl.annotateFunction(function (_self, _recursive, _mode) {
    /* Statements */
    return _makeDirectory_4(_system, _pathString_1(_self), _recursive, _mode);
  }, ["self", "recursive", "mode"]),
  "{ :self :recursive :mode |\n\t\tsystem.makeDirectory(self.pathString, recursive, mode)\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "modificationTime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _modificationTime_2(_system, _pathString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tsystem.modificationTime(self.pathString)\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "readBinaryFile",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _readBinaryFile_2(_system, _pathString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tsystem.readBinaryFile(self.pathString)\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "readDirectoryFileNames",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _readDirectoryFileNames_2(_system, _pathString_1(_self)),
      _FilePath_1,
    );
  }, ["self"]),
  "{ :self |\n\t\tsystem.readDirectoryFileNames(self.pathString).collect(FilePath/1)\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "readTextFile",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _readTextFile_2(_system, _pathString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tsystem.readTextFile(self.pathString)\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "removeDirectory",
  ["self", "recursive"],
  sl.annotateFunction(function (_self, _recursive) {
    /* Statements */
    return _removeDirectory_3(_system, _pathString_1(_self), _recursive);
  }, ["self", "recursive"]),
  "{ :self :recursive |\n\t\tsystem.removeDirectory(self.pathString, recursive)\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "removeFile",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _removeFile_2(_system, _pathString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tsystem.removeFile(self.pathString)\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "replaceExtension",
  ["self", "existing", "replacement"],
  sl.annotateFunction(function (_self, _existing, _replacement) {
    /* Statements */
    return _FilePath_1(
      _stringReplace_2(
        _pathString_1(_self),
        _hyphenMinusGreaterThanSign_2(_existing, _replacement),
      ),
    );
  }, ["self", "existing", "replacement"]),
  "{ :self :existing :replacement |\n\t\tFilePath(\n\t\t\tself.pathString.stringReplace(\n\t\t\t\texisting -> replacement\n\t\t\t)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "stem",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pathStem_1(_pathString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.pathString.pathStem\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "writeBinaryFile",
  ["self", "data"],
  sl.annotateFunction(function (_self, _data) {
    /* Statements */
    return _writeBinaryFile_3(_system, _pathString_1(_self), _data);
  }, ["self", "data"]),
  "{ :self :data |\n\t\tsystem.writeBinaryFile(self.pathString, data)\n\t}",
);

sl.addMethodToExistingType(
  "FilePath",
  "FilePath",
  "writeTextFile",
  ["self", "data"],
  sl.annotateFunction(function (_self, _data) {
    /* Statements */
    return _writeTextFile_3(_system, _pathString_1(_self), _data);
  }, ["self", "data"]),
  "{ :self :data |\n\t\tsystem.writeTextFile(self.pathString, data)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FilePath",
  "readTextFileList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _readTextFileList_2(
      _system,
      _collect_2(_self, _absolutePathString_1),
    );
  }, ["self"]),
  "{ :self |\n\t\tsystem.readTextFileList(\n\t\t\tself.collect(absolutePathString/1)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "FilePath",
  "FilePath",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newFilePath_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewFilePath().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "FilePath",
  "pathBaseName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathBaseName(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sc.pathBaseName(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "FilePath",
  "pathDirectory",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathDirectory(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sc.pathDirectory(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "FilePath",
  "pathExtension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathExtension(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sc.pathExtension(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "FilePath",
  "pathIsAbsolute",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathIsAbsolute(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sc.pathIsAbsolute(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "FilePath",
  "pathNormalize",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathNormalize(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sc.pathNormalize(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "FilePath",
  "pathStem",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathStem(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sc.pathStem(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "FilePath",
  "splFilePath",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _FilePath_1(_splFileName_2(_system, _self));
  }, ["self"]),
  "{ :self |\n\t\tFilePath(system.splFileName(self))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FilePath",
  "pathJoin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathJoin(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sc.pathJoin(_self);\n\t\t>\n\t}",
);

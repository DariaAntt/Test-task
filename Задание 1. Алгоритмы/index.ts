import * as fs from "fs";
import * as path from "path";

type FolderInfo = {
  path: string;
  jsFilesCount: number;
};

const arr: string[] = ["folders\\A", "folders\\B", "folders\\C"];
const N: number = 4;

function getFinalFoldersWithJsFiles(arrPaths: string[]): FolderInfo[] {
  let result: FolderInfo[] = [];

  for (const rootPath of arrPaths) {
    result = result.concat(getFilesFromDirectory(rootPath));
  }

  return result;
}


function getFilesFromDirectory(arrPaths: string): FolderInfo[] {
  const entries = fs.readdirSync(arrPaths, { withFileTypes: true });

  const files = entries.filter((entry) => entry.isFile());
  const directories = entries.filter((entry) => entry.isDirectory());

  if (files.length > 0) {
    const jsFilesCount = files.filter(
      (file) => path.extname(file.name) === ".js"
    ).length;

    if (jsFilesCount > 0) {
      return [{
          path: arrPaths,
          jsFilesCount,
        },];
    }

    return [];
  }

  let result: FolderInfo[] = [];

  for (const directory of directories) {
    const subDirPath = path.join(arrPaths, directory.name);
    result = result.concat(getFilesFromDirectory(subDirPath));
  }

  return result;
}


function divisionIntoGroups<T>(arr: T[], n: number): T[][]  {
  if (n <= 0) {
    throw new Error("Количество групп должно быть больше 0");
  }

  const res: T[][] = Array.from({length: n}, () => []);

  arr.forEach((item, index) => {
    const groupIndex = index % n;
    res[groupIndex]!.push(item);
  });

  return res;
}


const result = getFinalFoldersWithJsFiles(arr);

const groups = divisionIntoGroups(result, N);

console.log("Уровень 1 и 2:");
console.log(result);

console.log('------------------------');

console.log("Уровень 3:");
console.log(groups);
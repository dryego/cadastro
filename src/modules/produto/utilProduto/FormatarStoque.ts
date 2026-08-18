import { UnidadeMedida } from "../schemas/ProdutoSchema";

export class FormatarEstoque {
  private aceitarFarcionado(unidade: UnidadeMedida): boolean {
    const unidadeInteira: UnidadeMedida[] = ["UN", "CX"];
    return !unidadeInteira.includes(unidade);
  }

  validarQuantidadeEstoque(
    quantidade: number,
    unidade: UnidadeMedida,
  ): boolean {
    if (quantidade < 0) return false;

    if (!this.aceitarFarcionado(unidade)) {
      return Number.isInteger(quantidade);
    }
    return true;
  }

  formatarQunatidadeEstoque(
    quantidade: number,
    unidadeMediada: UnidadeMedida,
  ): number {
    if (!this.aceitarFarcionado) {
      return Math.floor(quantidade);
    }
    return Number(quantidade.toFixed(3));
  }
}
